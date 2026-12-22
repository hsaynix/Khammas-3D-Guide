using System;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Threading;
using System.Diagnostics;
using System.IO;
using Forms = System.Windows.Forms;

sealed class Khammas : Window {
    readonly Image pet = new Image();
    readonly BitmapSource[] frames = new BitmapSource[88];
    readonly Stopwatch clock = Stopwatch.StartNew();
    readonly DispatcherTimer timer = new DispatcherTimer();
    readonly Random rng = new Random();
    readonly MenuItem follow = new MenuItem { Header="Follow mouse", IsCheckable=true, IsChecked=true };
    readonly MenuItem wander = new MenuItem { Header="Walk around", IsCheckable=true };
    Point pressed, target;
    bool holding, moving;
    long last, started, nextWalk, nextJump=18000, restUntil;
    int action=3, size=1;
    static readonly int[] count={6,8,8,6,7,8,6,6,6};
    static readonly int[] ms={165,110,110,155,115,155,170,150,160};
    [STAThread] static void Main(){
        try { new Application().Run(new Khammas()); }
        catch(Exception error){ MessageBox.Show(error.Message,"Khammas"); }
    }
    Khammas(){
        Title="Khammas";
        WindowStyle=WindowStyle.None;
        ResizeMode=ResizeMode.NoResize;
        AllowsTransparency=true;
        Background=Brushes.Transparent;
        Topmost=true;
        ShowActivated=false;
        Width=156; Height=169;
        var sheet=new BitmapImage();
        sheet.BeginInit();
        sheet.CacheOption=BitmapCacheOption.OnLoad;
        sheet.UriSource=new Uri(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"Khammas.png"));
        sheet.EndInit();
        if(sheet.PixelWidth!=1536 || sheet.PixelHeight!=2288) throw new Exception("Wrong Khammas.png size");
        for(int i=0;i<88;i++){
            if(i<72 && i%8>=count[i/8]) continue;
            frames[i]=new CroppedBitmap(sheet,new Int32Rect(i%8*192,i/8*208,192,208));
            frames[i].Freeze();
        }
        Content=pet;
        pet.Source=frames[24];
        RenderOptions.SetBitmapScalingMode(pet,BitmapScalingMode.HighQuality);
        var area=SystemParameters.WorkArea;
        Left=area.Right-Width-36; Top=area.Bottom-Height;
        var menu=new ContextMenu();
        pet.ContextMenu=menu;
        menu.Items.Add(follow); menu.Items.Add(wander);
        follow.Click+=delegate {wander.IsChecked=false; moving=false;};
        wander.Click+=delegate {follow.IsChecked=false; moving=false; nextWalk=0;};
        Add(menu,"Stay here",delegate {follow.IsChecked=wander.IsChecked=false; moving=false;});
        Add(menu,"Jump",delegate {Play(4);});
        Add(menu,"Wave",delegate {Play(3);});
        Add(menu,"Thumbs up",delegate {Play(6);});
        Add(menu,"Sad",delegate {Play(5);});
        Add(menu,"Think",delegate {Play(7);});
        Add(menu,"Change size",delegate {
            size=(size+1)%3;
            double w=new double[]{108,156,204}[size];
            Left+=(Width-w)/2; Top+=Height-w*13/12;
            Width=w; Height=w*13/12; Clamp();
        });
        Add(menu,"Exit Khammas",delegate {Close();});
        pet.MouseLeftButtonDown+=delegate {
            holding=true; pressed=Pointer(); pet.CaptureMouse();
        };
        pet.MouseMove+=delegate {
            if(holding && Mouse.LeftButton==MouseButtonState.Pressed && (Pointer()-pressed).Length>5){
                holding=false; pet.ReleaseMouseCapture();
                DragMove(); Clamp(); restUntil=clock.ElapsedMilliseconds+3000;
            }
        };
        pet.MouseLeftButtonUp+=delegate {
            if(holding){holding=false;pet.ReleaseMouseCapture(); Play(4);}
        };
        pet.LostMouseCapture+=delegate {holding=false;};
        KeyDown+=delegate(object sender,KeyEventArgs e){if(e.Key==Key.Escape) Close();};
        timer.Interval=TimeSpan.FromMilliseconds(32);
        timer.Tick+=Tick;
        Loaded+=delegate {Play(3);timer.Start();};
        Closed+=delegate {timer.Stop();};
    }
    void Add(ContextMenu menu,string label,Action handler){
        var item=new MenuItem{Header=label};
        item.Click+=delegate {handler();}; menu.Items.Add(item);
    }
    Point Pointer(){
        var p=Forms.Cursor.Position;
        return PresentationSource.FromVisual(this).CompositionTarget.TransformFromDevice.Transform(new Point(p.X,p.Y));
    }
    void Clamp(){
        var a=SystemParameters.WorkArea;
        Left=Math.Max(a.Left,Math.Min(a.Right-Width,Left));
        Top=Math.Max(a.Top,Math.Min(a.Bottom-Height,Top));
    }
    void Play(int row){action=row;started=clock.ElapsedMilliseconds;moving=false;}
    void Tick(object sender,EventArgs e){
        long now=clock.ElapsedMilliseconds;
        double dt=Math.Min(0.06,(now-last)/1000.0);last=now;
        if(holding || pet.ContextMenu.IsOpen)return;
        if(action>=0){
            int frame=(int)((now-started)/ms[action]);
            if(frame<count[action]){pet.Source=frames[action*8+frame];return;}
            action=-1;
        }
        var a=SystemParameters.WorkArea;
        Point cursor=Pointer(), center=new Point(Left+Width/2,Top+Height/2);
        Vector gaze=cursor-center;
        if(now>=nextJump && (follow.IsChecked || wander.IsChecked)){
            nextJump=now+rng.Next(20000,40000);Play(4);return;
        }
        if(now>=restUntil && follow.IsChecked){
            if(gaze.Length>Width+85)moving=true;
            if(gaze.Length<Width+32)moving=false;
            target=cursor;
        } else if(now>=restUntil && wander.IsChecked){
            if(now>=nextWalk){
                target=new Point(a.Left+Width/2+rng.NextDouble()*(a.Width-Width),a.Bottom-Height/2);
                nextWalk=now+rng.Next(6000,13000);moving=true;
            }
        } else moving=false;
        Vector delta=target-center;
        if(moving && delta.Length>3){
            double step=Math.Min(delta.Length,dt*210);
            delta.Normalize();
            Left+=delta.X*step; Top+=delta.Y*step; Clamp();
            if((new Point(Left+Width/2,Top+Height/2)-center).Length>0.1){
                pet.Source=frames[(delta.X>=0?8:16)+(int)(now/110%8)];return;
            }
        }
        moving=false;
        int look=((int)Math.Round(Math.Atan2(gaze.X,-gaze.Y)*8/Math.PI)+16)%16;
        pet.Source=frames[follow.IsChecked && now%5200>1000 ? 72+look : (int)(now/165%22==4?5:0)];
    }
}
