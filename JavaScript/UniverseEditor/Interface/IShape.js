"use strict";

function checkInBox(p, e, o, T)
{
    const r = (e.X ?? 0) + (p.X ?? 0);
    t = (e.Y ?? 0) + (p.Y ?? 0);
    i = (e.Z ?? 0) + (p.Z ?? 0);
    var e = T.X ?? 0;
    p = T.Y ?? 0;
    T = T.Z ?? 0;
    s = o.X ?? 0;
    y = o.Y ?? 0;
    o = o.Z ?? 0;
    return !(r - e > s || r + e < s || t - p > y || t + p < y || i - T > o || i + T < o)
}

function checkInSphere(p, e, o, T)
{
    const r = (e.X ?? 0) + (p.X ?? 0);
    t = (e.Y ?? 0) + (p.Y ?? 0);
    i = (e.Z ?? 0) + (p.Z ?? 0);
    e = (o.X ?? 0) - r;
    p = (o.Y ?? 0) - t;
    o = (o.Z ?? 0) - i;
    return !(T * T < e * e + p * p + o * o)
}
var ETipsActorType, ETipsActorColorType, ETipsActorTransformType;

function pickShapeParam(p)
{
    var e = p.Type;
    e = exports.shapeStructTemplates[e];
    o = {};
    for (const T of Object.keys(e)) o[T] = p[T];
    return o
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.pickShapeParam = exports.shapeStructTemplates = exports.ETipsActorTransformType = exports.ETipsActorColorType = exports.ETipsActorType = exports.checkInSphere = exports.checkInBox = void 0;
exports.checkInBox = checkInBox;
exports.checkInSphere = checkInSphere,
    function (p)
    {
        p[p.Sphere = 0] = "Sphere";
        p[p.Box = 1] = "Box";
        p[p.Cylinder = 2] = "Cylinder";
        p[p.CylinderSector = 3] = "CylinderSector";
        p[p.HollowCylinder = 4] = "HollowCylinder";
        p[p.HollowSphere = 5] = "HollowSphere";
        p[p.Cone = 6] = "Cone";
        p[p.Sector = 7] = "Sector";
        p[p.TargetPoint = 8] = "TargetPoint";
        p[p.Laser = 9] = "Laser";
        p[p.Spline = 10] = "Spline";
        p[p.SplineEffect = 11] = "SplineEffect";
        p[p.Track = 12] = "Track";
        p[p.BottomAlignSemiBox = 13] = "BottomAlignSemiBox";
        p[p.GraphPoint = 14] = "GraphPoint";
        p[p.GraphLine = 15] = "GraphLine";
        p[p.Spotlight = 16] = "Spotlight"
    }(ETipsActorType = exports.ETipsActorType || (exports.ETipsActorType = {})),
    function (p)
    {
        p[p.Inner = 0] = "Inner";
        p[p.Outer = 1] = "Outer"
    }(ETipsActorColorType = exports.ETipsActorColorType || (exports.ETipsActorColorType = {})),
    function (p)
    {
        p[p.Absolute = 0] = "Absolute";
        p[p.Relative = 1] = "Relative"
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
    }
};
exports.pickShapeParam = pickShapeParam;
//# sourceMappingURL=IShape.js.map
