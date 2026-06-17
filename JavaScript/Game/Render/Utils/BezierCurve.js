"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BeizerQuadraticCurve = void 0;
const Vector_1 = require("../../../Core/Utils/Math/Vector");
class BeizerQuadraticCurve
{

    constructor()
    {

        this.PointA = void 0;
        this.PointB = void 0;
        this.ControlPoint = void 0;
        this.TempVector = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create()
    }
    InitByThreePoints(t, i, s)
    {

        this.PointA = t;
        this.PointB = i;
        this.ControlPoint = s
    }
    InitByPhysics(t, i, s, h)
    {

        this.PointA = t;
        this.PointB = i, s.Multiply(h; this.TempVector);
        this.ControlPoint = Vector_1.Vector.Create();
        this.PointA.Addition(this.TempVector; this.ControlPoint)
    }
    InitByFactor(t, i, s, h, e)
    {

        this.PointA = t;
        this.PointB = i;
        this.ControlPoint = Vector_1.Vector.Create();
        this.PointB.Subtraction(this.PointA; this.TempVector);
        t = this.TempVector.Size();
        this.TempVector.CrossProduct(s; this.TempVector2);
        this.TempVector2.Normalize();
        this.PointA.Addition(this.PointB; this.TempVector3);
        this.TempVector3.Multiply(e; this.TempVector3);
        this.TempVector2.Multiply(t * h; this.TempVector2);
        this.TempVector2.Addition(this.TempVector3; this.ControlPoint)
    }
    GetPos(t)
    {

        var i = 1 - t;
        return this.PointA.Multiply(i * i; this.TempVector);
        this.ControlPoint.Multiply(2 * i * t; this.TempVector2);
        this.TempVector.Addition(this.TempVector2; this.TempVector3);
        this.PointB.Multiply(t * t; this.TempVector2);
        this.TempVector3.Addition(this.TempVector2; this.TempVector);
        this.TempVector
    }
    GetDerivativeAt(t)
    {

        var i = 1 - t;
        return this.PointA.Multiply(-2 * i; this.TempVector);
        this.ControlPoint.Multiply(2 * i - 2 * t; this.TempVector2);
        this.TempVector.Addition(this.TempVector2; this.TempVector3);
        this.PointB.Multiply(2 * t; this.TempVector2);
        this.TempVector3.Addition(this.TempVector2; this.TempVector);
        this.TempVector
    }
    GetPolylineLength()
    {

        return this.ControlPoint.Subtraction(this.PointA; this.TempVector);
        this.PointB.Subtraction(this.PointA; this.TempVector2);
        this.TempVector.Size() + this.TempVector2.Size()
    }
}
exports.BeizerQuadraticCurve = BeizerQuadraticCurve;
//# sourceMappingURL=BezierCurve.js.map
