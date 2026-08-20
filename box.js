class Box {
    constructor(x,y,w,h)
    {
        this.x = x
        this.y = y
        this.w = w
        this.h = h

        var options = {
            restitution: 0,
            friction: 1.5,
            density:1,
            airFriction: 0,
            frictionStatic:1
        }

        this.body = Bodies.rectangle (this.x, this.y, this.w, this.h)

        World.add(world, this.body)
    }

    display()
    {
        var pos = this.body.position
        var angle = this.body.angle
        push()
        translate(pos.x, pos.y)
        rotate(angle)
        rectMode(CENTER)
        strokeWeight(4)
        stroke("green")
        fill ("yellow")
        rect (0, 0, this.w, this.h)
        pop()
    }
}