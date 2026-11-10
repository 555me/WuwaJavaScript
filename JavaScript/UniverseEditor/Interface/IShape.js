"use strict";

function checkInBox(e, o, p, r)
{
    const T = (o.X ?? 0) + (e.X ?? 0);
    t = (o.Y ?? 0) + (e.Y ?? 0);
    i = (o.Z ?? 0) + (e.Z ?? 0);
    var o = r.X ?? 0;
    e = r.Y ?? 0;
    r = r.Z ?? 0;
    s = p.X ?? 0;
    y = p.Y ?? 0;
    p = p.Z ?? 0;
    return !(T - o > s || T + o < s || t - e > y || t + e < y || i - r > p || i + r < p)
}

function checkInSphere(e, o, p, r)
{
    const T = (o.X ?? 0) + (e.X ?? 0);
    t = (o.Y ?? 0) + (e.Y ?? 0);
    i = (o.Z ?? 0) + (e.Z ?? 0);
    o = (p.X ?? 0) - T;
    e = (p.Y ?? 0) - t;
    p = (p.Z ?? 0) - i;
    return !(r * r < o * o + e * e + p * p)
}
var ETipsActorType, ENoiseBubbleColor, ETipsActorColorType, ETipsActorTransformType;

function pickShapeParam(e)
{
    var o = e.Type;
    o = exports.shapeStructTemplates[o];
    p = {};
    for (const r of Object.keys(o)) p[r] = e[r];
    return p
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.pickShapeParam = exports.shapeStructTemplates = exports.ETipsActorTransformType = exports.ETipsActorColorType = exports.ENoiseBubbleColor = exports.ETipsActorType = exports.checkInSphere = exports.checkInBox = void 0;
exports.checkInBox = checkInBox;
exports.checkInSphere = checkInSphere,
    function (e)
    {
        e[e.Sphere = 0] = "Sphere";
        e[e.Box = 1] = "Box";
        e[e.Cylinder = 2] = "Cylinder";
        e[e.CylinderSector = 3] = "CylinderSector";
        e[e.HollowCylinder = 4] = "HollowCylinder";
        e[e.HollowSphere = 5] = "HollowSphere";
        e[e.Cone = 6] = "Cone";
        e[e.Sector = 7] = "Sector";
        e[e.TargetPoint = 8] = "TargetPoint";
        e[e.Laser = 9] = "Laser";
        e[e.Spline = 10] = "Spline";
        e[e.SplineEffect = 11] = "SplineEffect";
        e[e.Track = 12] = "Track";
        e[e.BottomAlignSemiBox = 13] = "BottomAlignSemiBox";
        e[e.GraphPoint = 14] = "GraphPoint";
        e[e.GraphLine = 15] = "GraphLine";
        e[e.Spotlight = 16] = "Spotlight";
        e[e.NoiseBubble = 17] = "NoiseBubble"
    }(ETipsActorType = exports.ETipsActorType || (exports.ETipsActorType = {})),
    function (e)
    {
        e.Green = "Green";
        e.Red = "Red";
        e.Purple = "Purple";
        e.Blue = "Blue";
        e.Black = "Black";
        e.Golden = "Golden"
    }(ENoiseBubbleColor = exports.ENoiseBubbleColor || (exports.ENoiseBubbleColor = {})),
    function (e)
    {
        e[e.Inner = 0] = "Inner";
        e[e.Outer = 1] = "Outer"
    }(ETipsActorColorType = exports.ETipsActorColorType || (exports.ETipsActorColorType = {})),
    function (e)
    {
        e[e.Absolute = 0] = "Absolute";
        e[e.Relative = 1] = "Relative"
    }(ETipsActorTransformType = exports.ETipsActorTransformType || (exports.ETipsActorTransformType = {}));
exports.shapeStructTemplates = {
    [ETipsActorType.Box]:
    {
        X: 0,
        Y: 0,
        Z: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Box
    },
    [ETipsActorType.BottomAlignSemiBox]:
    {
        X: 0,
        Y: 0,
        Z: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.BottomAlignSemiBox
    },
    [ETipsActorType.Sphere]:
    {
        Radius: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Sphere
    },
    [ETipsActorType.HollowSphere]:
    {
        Radius: 50,
        InnerRadius: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.HollowSphere
    },
    [ETipsActorType.Cylinder]:
    {
        Radius: 0,
        Height: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Cylinder
    },
    [ETipsActorType.CylinderSector]:
    {
        Radius: 0,
        Height: 0,
        Angle: 30,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.CylinderSector
    },
    [ETipsActorType.HollowCylinder]:
    {
        Radius: 10,
        Height: 0,
        InnerRadius: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.HollowCylinder
    },
    [ETipsActorType.Cone]:
    {
        Radius: 0,
        Height: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Cone
    },
    [ETipsActorType.Spotlight]:
    {
        Radius: 0,
        Height: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Spotlight
    },
    [ETipsActorType.Sector]:
    {
        Radius: 0,
        Angle: 0,
        Offset: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Sector
    },
    [ETipsActorType.TargetPoint]:
    {
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.TargetPoint,
        Label: ""
    },
    [ETipsActorType.Laser]:
    {
        Height: 0,
        Radius: 0,
        ColorType: ETipsActorColorType.Inner,
        Type: ETipsActorType.Laser
    },
    [ETipsActorType.Spline]:
    {
        Type: ETipsActorType.Spline,
        EntityId: 0
    },
    [ETipsActorType.SplineEffect]:
    {
        Type: ETipsActorType.SplineEffect,
        EntityId: 0
    },
    [ETipsActorType.Track]:
    {
        Type: ETipsActorType.Track,
        EntityId: 0,
        Width: 250
    },
    [ETipsActorType.GraphPoint]:
    {
        Size: .5,
        Type: ETipsActorType.GraphPoint
    },
    [ETipsActorType.GraphLine]:
    {
        Start:
        {
            X: 0,
            Y: 0,
            Z: 0
        },
        End:
        {
            X: 0,
            Y: 0,
            Z: 0
        },
        Thickness: .1,
        Type: ETipsActorType.GraphLine
    },
    [ETipsActorType.NoiseBubble]:
    {
        Color: ENoiseBubbleColor.Green,
        Type: ETipsActorType.NoiseBubble
    }
};
exports.pickShapeParam = pickShapeParam;
//# sourceMappingURL=IShape.js.map
