class Log {
    constructor(x,y,h,angle)
    {
        this.x = x
        this.y = y
        this.h = h
        this.angle = angle

        var options = {
            restitution: 0,
            friction: 1,
            density: 1,
            frictionAir: 0.01,
            frictionStatic: 1
        }
        this.w = 20
        this.body = Bodies.rectangle(this.x, this.y, this.w, this.h, options)
        Body.setAngle(this.body, this.angle)
        World.add(world, this.body)
        
    }

    display()
    {
        var pos = this.body.position
        var angle = this.body.angle
        push()
        translate (pos.x, pos.y)
        rotate(angle)
        rectMode(CENTER)
        stroke("brown")
        fill("coral")
        rect (0,0, this.w,this.h)
        pop()
    }
}
