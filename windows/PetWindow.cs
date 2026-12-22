using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using System.Windows.Threading;

namespace PixelPets.Windows;

public sealed class PetWindow : Window
{
    private readonly DispatcherTimer _timer = new() { Interval = TimeSpan.FromMilliseconds(33) };
    private double _x = 180;
    private double _y = 160;
    private double _vx = 1.4;
    private double _vy = 0.8;

    public PetWindow()
    {
        Width = 112;
        Height = 104;
        WindowStyle = WindowStyle.None;
        AllowsTransparency = true;
        Background = Brushes.Transparent;
        Topmost = true;
        ShowInTaskbar = false;
        ShowActivated = false;
        ResizeMode = ResizeMode.NoResize;
        Content = new TextBlock
        {
            Text = "🐈",
            FontSize =  sixty,
            HorizontalAlignment = HorizontalAlignment.Center,
            VerticalAlignment = VerticalAlignment.Center,
            Effect = new System.Windows.Media.Effects.DropShadowEffect
            {
                BlurRadius = 8,
                ShadowDepth = 2,
                Opacity = 0.35
            }
        };
        Left = _x;
        Top = _y;
        _timer.Tick += MovePet;
        _timer.Start();
        Closed += (_, _) => _timer.Stop();
    }

    private const double sixty = 60;

    private void MovePet(object? sender, EventArgs e)
    {
        var area = SystemParameters.WorkArea;
        _x += _vx;
        _y += _vy;

        if (_x < area.Left || _x + Width > area.Right) _vx *= -1;
        if (_y < area.Top || _y + Height > area.Bottom) _vy *= -1;

        _x = Math.Clamp(_x, area.Left, Math.Max(area.Left, area.Right - Width));
        _y = Math.Clamp(_y, area.Top, Math.Max(area.Top, area.Bottom - Height));
        Left = _x;
        Top = _y;
    }
}
