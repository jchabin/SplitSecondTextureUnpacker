# Split Second Texture Unpack/Repack Tool

This is intended to work with, and tested on, Split/Second Community Edition,
where assets and config files are dumped in `/data/resident` of the game
directory. I'm assuming manual tools will also leave the game in the same state.

This is written for NodeJS v18.18.0. Probably works on other versions. No other
dependencies are needed.

## Unpack
```node unpack /Split/Second/Directory/Here```

This will unpack `.textures` and `.streamtex` files in the `bodies` and
`frontend/bodies` directories. I will probably expand this to also operate on
`chassis` as well, but I haven't gotten around to it. New `.dds` files will be
created in the directories they came from, and can be edited in most
photo editor tools.

This will also create backup files, which can be restored to.

### Note for editing images:
The image you probably want to edit for custom liveries is
`CARNAME_bodypaint.dds`. When exporting from a photo editor, I've had good
results using BC1 compression. Do not change the resolution or size of the image.
Split/Second cannot handle it at all AFAIK, and neither can this tool.

## Repack
```node repack /Split/Second/Directory/Here```

This will take all `.dds` files and put them back in the `.textures` and
`.streamtex` files. This will make them visible in-game, but they won't show up
in the vehicle selection menu yet.

## Set up menu
```node setupmenu /Split/Second/Directory/Here```

Takes vehicle textures and copies them to the `.streamtex` files in
`frontend/directories`, which makes your changes show up in the vehicle select
view.

## Restore to backup
```node restore /Split/Second/Directory/Here```

Restores all textures to the backup files. Can be useful if one of your textures
gets mangled or corrupted, and it breaks your game.

## Basic Workflow

The most basic (and probably most common) use for this will be custom liveries.
Find your Split Second game directory, it should have `SplitSecond.exe` in it.
First, run

```node unpack /Split/Second/Directory/Here```

which will give you `.dds` files. Find the `CARNAME_bodypaint.dds` file for the
car you want to change, and open it in a photo editor (Paint.NET and PhotoPea
both work for me). Add whatever you want to the image, just don't change the
image size. Next, run

```node repack /Split/Second/Directory/Here```
and
```node setupmenu /Split/Second/Directory/Here```

Which will propagate your textures into both the menu and the game. If you
launch the game now, you should see your new textures.

### Distributing Custom Liveries

The only files needed for custom liveries are
`/data/resident/vehicles/bodies/CARNAME/CARNAME_bodypaint.textures` and
`/data/resident/vehicles/frontend/bodies/CARNAME/CARNAME.streamtex`. Everything
else can be ignored when sharing your mod.
