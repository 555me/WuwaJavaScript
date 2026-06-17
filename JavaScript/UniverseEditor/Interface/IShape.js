"use strict";

function checkInBox(p, o, e, r) {
    const T = (o.X ?? 0) + (p.X ?? 0),
        t = (o.Y ?? 0) + (p.Y ?? 0),
        s = (o.Z ?? 0) + (p.Z ?? 0);
    var o = r.X ?? 0,
        p = r.Y ?? 0,
        r = r.Z ?? 0,
        i = e.X ?? 0,
        y = e.Y ?? 0,
        e = e.Z ?? 0;
    return !(T - o > i || T + o < i || t - p > y || t + p < y || s - r > e || s + r < e)
}

function checkInSphere(p, o, e, r) {
    const T = (o.X ?? 0) + (p.X ?? 0),
        t = (o.Y ?? 0) + (p.Y ?? 0),
        s = (o.Z ?? 0) + (p.Z ?? 0);
    o = (e.X ?? 0) - T, p = (e.Y ?? 0) - t, e = (e.Z ?? 0) - s;
    return !(r * r < o * o + p * p + e * e)
}
var ETipsActorType, ETipsActorColorType, ETipsActorTransformType;

function pickShapeParam(p) {
    var o = p.Type,
        o = exports.shapeStructTemplates[o],
        e = {};
    for (const r of Object.keys(o)) e[r] = p[r];
    return e
}
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.pickShapeParam = exports.shapeStructTemplates = exports.ETipsActorTransformType = exports
    .ETipsActorColorType = exports.ETipsActorType = exports.checkInSphere = exports.checkInBox = void 0, exports
    .checkInBox = checkInBox, exports.checkInSphere = checkInSphere,
    function (p) {
        p[p.Sphere = 0] = "Sphere", p[p.Box = 1] = "Box", p[p.Cylinder = 2] = "Cylinder", p[p.CylinderSector = 3] =
            "CylinderSector", p[p.HollowCylinder = 4] = "HollowCylinder", p[p.HollowSphere = 5] = "HollowSphere", p[p
                .Cone = 6] = "Cone", p[p.Sector = 7] = "Sector", p[p.TargetPoint = 8] = "TargetPoint", p[p.Laser = 9] =
            "Laser", p[p.Spline = 10] = "Spline", p[p.SplineEffect = 11] = "SplineEffect", p[p.Track = 12] = "Track", p[
                p.BottomAlignSemiBox = 13] = "BottomAlignSemiBox"
    }(ETipsActorType = exports.ETipsActorType || (exports.ETipsActorType = {})),
    function (p) {
        p[p.Inner = 0] = "Inner", p[p.Outer = 1] = "Outer"
    }(ETipsActorColorType = exports.ETipsActorColorType || (exports.ETipsActorColorType = {})),
    function (p) {
        p[p.Absolute = 0] = "Absolute", p[p.Relative = 1] = "Relative"
    }(ETipsActorTransformType = exports.ETipsActorTransformType || (exports.ETipsActorTransformType = {})), exports
    .shapeStructTemplates = {
        [ETipsActorType.Box]: {
            X: 0,
            Y: 0,
            Z: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.Box
        },
        [ETipsActorType.BottomAlignSemiBox]: {
            X: 0,
            Y: 0,
            Z: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.BottomAlignSemiBox
        },
        [ETipsActorType.Sphere]: {
            Radius: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.Sphere
        },
        [ETipsActorType.HollowSphere]: {
            Radius: 50,
            InnerRadius: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.HollowSphere
        },
        [ETipsActorType.Cylinder]: {
            Radius: 0,
            Height: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.Cylinder
        },
        [ETipsActorType.CylinderSector]: {
            Radius: 0,
            Height: 0,
            Angle: 30,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.CylinderSector
        },
        [ETipsActorType.HollowCylinder]: {
            Radius: 10,
            Height: 0,
            InnerRadius: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.HollowCylinder
        },
        [ETipsActorType.Cone]: {
            Radius: 0,
            Height: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.Cone
        },
        [ETipsActorType.Sector]: {
            Radius: 0,
            Angle: 0,
            Offset: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.Sector
        },
        [ETipsActorType.TargetPoint]: {
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.TargetPoint,
            Label: ""
        },
        [ETipsActorType.Laser]: {
            Height: 0,
            Radius: 0,
            ColorType: ETipsActorColorType.Inner,
            Type: ETipsActorType.Laser
        },
        [ETipsActorType.Spline]: {
            Type: ETipsActorType.Spline,
            EntityId: 0
        },
        [ETipsActorType.SplineEffect]: {
            Type: ETipsActorType.SplineEffect,
            EntityId: 0
        },
        [ETipsActorType.Track]: {
            Type: ETipsActorType.Track,
            EntityId: 0,
            Width: 250
        }
    }, exports.pickShapeParam = pickShapeParam;
//# sourceMappingURL=IShape.js.map
