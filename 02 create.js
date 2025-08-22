db.managers.insertOne({
    item:"canvas" , qty:"20", tags:["cotton"], size:{h:23,w:20,l:9}
})

db.programmers.insertMany(
[{item:"canvas1" , qty:"25", tags:["cotton"], size:{h:23,w:20,l:9}},{item:"canvas2" , qty:"23", tags:["zinc"], size:{h:2,w:24,l:1}},{item:"canvas3" , qty:"10", tags:["linen"], size:{h:22,w:26,l:19}}]
)