# Pixel Pets for Windows

This is a separate native Windows implementation. It does not replace or modify the GNOME Shell extension in the repository root.

## Requirements

- Windows 10 or Windows 11
- .NET 8 SDK (Windows Desktop workload / WPF support)

## Run from source

Open PowerShell in this folder:

```powershell
dotnet run
```

The Settings window currently launches a basic transparent desktop companion overlay. This is an early foundation, not a feature-complete port: the Linux pet artwork, species, skins, multi-pet system, window-roof navigation, saved preferences and full animation state machine have not yet been ported.

## Build a self-contained Windows app

```powershell
dotnet publish .\PixelPets.Windows.csproj -c Release -r win-x64 --self-contained true
```

The published app is written under `bin\Release\net8.0-windows\win-x64\publish\`. A proper signed installer and Start Menu integration will be added after the Windows app's features and packaging are ready.
