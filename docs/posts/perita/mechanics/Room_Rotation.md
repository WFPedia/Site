---
title: Room Rotation
author: UnOriginaIGN, SilvieNyan
hidden: true
---

# Room Rotation

The Order location in Perita Rebellion is set and due to this, players can predict where to head to next after completing an Order without the need to wait for a marker.

Perita Rebellion has 4 Rooms the player will be bouncing between, with Spawnroom being **Room 1** and **Room 4** being the tile Order 4 is in.  
After Order 4 ends in Room 4, Orders will start looping back in reverse (`Room 1 → Room 2 → Room 3 → Room 4 → Room 3 → Room 2 → Room 1 → ...`), as shown in the table and the image below:

| **Order** | **1** | **2** | **3** | **4** | **5** | **6** | **7** | **8** | **9** | **10** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Room** | 1 | 2 | 3 | 4 | 3 | 2 | 1 | 2 | 3 | 4 |

![](https://cdn.wfpedia.com/perita/map_overview.webp)

## Skip Tile Exception

There is an exception to this. If the Room in the picture below is Room 2 or 3 and has Connectors that are not Caveside, it will skip once rotating back on either Order 5 or 6.

*For example:*
*If this is Room 3, Order 5 will instead be located in Room 2 due to skipping this Room. This Room is only viable if it is Room 4 or has both Connectors inside the middle structure.*

![](https://cdn.wfpedia.com/perita/Skip_Tile.webp)

## Weird Room Layout Exception

When the tile layout is circular and the last Room is closer coordinate-wise to the first Room than to the (usually intended) 2nd Room, your 2nd Order may spawn in Room 4, followed by the 3rd Order spawning in Room 2. This bug may occur with other tiles but is exceptionally rare.