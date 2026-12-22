using System.Windows;

namespace PixelPets.Windows;

public partial class MainWindow : Window
{
    private PetWindow? _petWindow;

    public MainWindow()
    {
        InitializeComponent();
    }

    private void ShowPet_Click(object sender, RoutedEventArgs e)
    {
        if (_petWindow is null || !_petWindow.IsVisible)
        {
            _petWindow = new PetWindow();
            _petWindow.Closed += (_, _) => _petWindow = null;
            _petWindow.Show();
        }
        else
        {
            _petWindow.Activate();
        }
    }

    private void HidePet_Click(object sender, RoutedEventArgs e)
    {
        _petWindow?.Close();
        _petWindow = null;
    }
}
