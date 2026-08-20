class Pig{
    constructor(x,y)
    {
      this.x = x
      this.y = y
      
      var options = {
        restitution: 0,
        friction: 1,
        density: 1,
        frictionStatic: 1
      }
      this.w = 50
      this.h = 50
      this.body = Bodies.rectangle(this.x, this.y, this.w, this.h, options)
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
        fill("green")
        rect(0,0, this.w, this.h)
        pop()
    }
}