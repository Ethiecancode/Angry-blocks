const Engine = Matter.Engine 
const World = Matter.World 
const Bodies = Matter.Bodies 
const Body = Matter.Body

var engine, world
var ground
var box1, box2, box3, box4, box5
var pig1, pig2
var log1, log2, log3, log4

function setup ()
{
    createCanvas (1200, 400)
    engine = Engine.create ()
    world = engine.world 

    ground = new Ground(600, height, 1200, 20)

    box1 = new Box(700, 320, 70, 70)

    box2 = new Box(920, 320, 70, 70)

    pig1 = new Pig(810, 350)

    log1 = new Log(800, 290, 300, PI/2)

    box3 = new Box(700, 240 ,70 , 70)

    box4 = new Box(920, 240 ,70 , 70)

    pig2 = new Pig(810, 220)

    log2 = new Log(810, 180, 300, PI/2)

    box5 = new Box(810, 160, 70, 70)

    console.log(log2)
}

function draw ()
{
    background (0)
    Engine.update (engine)
    ground.display()
    box1.display()
    box2.display()
    box3.display()
    box4.display()
    box5.display()
    pig1.display()
    pig2.display()
    log1.display()
    log2.display()
}