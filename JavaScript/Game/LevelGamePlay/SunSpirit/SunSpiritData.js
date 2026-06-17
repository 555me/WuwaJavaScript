"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SunSpiritData = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
Queue_1 = require("../../../Core/Container/Queue");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
SunSpiritNonePerform_1 = require("./SunSpiritPerform/SunSpiritNonePerform");
SunSpiritNoneState_1 = require("./SunSpiritState/SunSpiritNoneState");
SunSpiritOccupiedByGearState_1 = require("./SunSpiritState/SunSpiritOccupiedByGearState");
SunSpiritOccupiedByPlayerState_1 = require("./SunSpiritState/SunSpiritOccupiedByPlayerState");
class SunSpiritData
{

    constructor(t)
    {

        this.SunSpiritId = t;
        this.InstId = 0;
        this.ConfigId = 0;
        this.AreaId = 0;
        this.PlayerId = 0;
        this.PbData = void 0;
        this.ac = new SunSpiritNoneState_1.SunSpiritNoneState(this);
        this.nsm = new Queue_1.Queue;
        this.wQm = new SunSpiritNonePerform_1.SunSpiritNonePerform(this, MathUtils_1.MathUtils.DefaultTransformProxy);
        this.LHo = void 0;
        this.asm = 0;
        this.hsm = void 0;
        this.zti = void 0;
        this.lsm = 0;
        this.LQm = void 0;
        this.PQm = 0;
        this.AQm = void 0;
        this.DQm = 0
    }
    get StateType()
    {

        return this.ac.StateType
    }
    StopCurrentSunSpiritState()
    {

        this.ac.IsFinished = !0
    }
    StopAllSunSpiritState()
    {

        this.ac.IsFinished = !0;
        this.nsm.Clear()
    }
    SetNextSunSpiritState(t)
    {

        this.nsm.Push(t)
    }
    StopAllAndSetNextSunSpiritState(t; i = !1)
    {

        !i && 0 === this.nsm.Size && this.ac.IsSameState(t) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 当前状态和目标状态相同，不执行切换") : (this.StopAllSunSpiritState(); this.SetNextSunSpiritState(t))
    }
    GetSunSpiritState()
    {

        return this.ac
    }
    TickState(t)
    {

        this.ac.IsFinished && (this.ac.Exit(), 0 < this.nsm.Size ? this.ac = this.nsm.Pop() : this.ac = new SunSpiritNoneState_1.SunSpiritNoneState(this); this.ac.Enter() || (this.ac.IsFinished = !0));
        this.ac.IsFinished || this.ac.Tick(t)
    }
    GetSunSpiritPerform()
    {

        return this.wQm
    }
    ChangeSunSpiritPerform(t)
    {

        var i = this.wQm;
        t = (this.wQm = t, Transform_1.Transform.Create());
        i = (i.GetTransform(t), i.Destroy(); this.wQm.Init());
        i || (this.wQm = new SunSpiritNonePerform_1.SunSpiritNonePerform(this, t); this.wQm.Init())
    }
    SetOrUpdateSunSpiritBasicDataByProto(t)
    {

        this.PbData = t;
        this.ConfigId = t.A5n;
        this.PlayerId = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        this.InstId = t.r6n;
        this.AreaId = ModelManager_1.ModelManager.SunSpiritModel.GetSunSpiritAreaIdByConfigId(this.InstId; this.ConfigId)
    }
    RefreshSunSpiritStateByCachedProto(t)
    {

        this.PbData && (ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable() ? this.PbData.oom?.rom ? this.StopAllAndSetNextSunSpiritState(new SunSpiritOccupiedByGearState_1.SunSpiritOccupiedByGearState(this; this.PbData.oom?.rom ?? 0; this.PbData.oom?.c5n ?? 0), t) : this.StopAllAndSetNextSunSpiritState(new SunSpiritOccupiedByPlayerState_1.SunSpiritOccupiedByPlayerState(this), t) : this.StopAllAndSetNextSunSpiritState(new SunSpiritNoneState_1.SunSpiritNoneState(this), t))
    }
    get Location()
    {

        if (this.asm < Time_1.Time.Frame)
        {

            if (this.LHo || (this.LHo = Vector_1.Vector.Create()), !this.wQm.GetTransformData(this.LHo)) return;
            this.asm = Time_1.Time.Frame
        }
        return this.LHo
    }
    get Rotator()
    {

        if (this.lsm < Time_1.Time.Frame)
        {

            if (this.zti || (this.zti = Rotator_1.Rotator.Create()); this.hsm || (this.hsm = Quat_1.Quat.Create()), !this.wQm.GetTransformData(void 0; this.zti)) return;
            this.zti.Quaternion(this.hsm);
            this.lsm = Time_1.Time.Frame
        }
        return this.zti
    }
    get Quaternion()
    {

        return this.Rotator?.Quaternion(this.hsm)
    }
    get Scale3D()
    {

        if (this.PQm < Time_1.Time.Frame)
        {

            if (this.LQm || (this.LQm = Vector_1.Vector.Create()), !this.wQm.GetTransformData(void 0, void 0; this.LQm)) return;
            this.PQm = Time_1.Time.Frame
        }
        return this.LQm
    }
    get Transform()
    {

        if (this.DQm < Time_1.Time.Frame)
        {

            if (this.AQm || (this.AQm = Transform_1.Transform.Create()), !this.wQm.GetTransform(this.AQm)) return;
            this.DQm = Time_1.Time.Frame
        }
        return this.AQm
    }
    SetLocation(t)
    {

        this.LHo || (this.LHo = Vector_1.Vector.Create());
        this.LHo.FromUeVector(t);
        this.asm = Time_1.Time.Frame;
        this.wQm.SetTransformData(this.LHo)
    }
    SetRotation(t)
    {

        this.zti || (this.zti = Rotator_1.Rotator.Create());
        this.hsm || (this.hsm = Quat_1.Quat.Create());
        var i = t;
        i instanceof Quat_1.Quat || i instanceof UE.Quat || void 0 !== i.X && void 0 !== i.Y && void 0 !== i.Z && void 0 !== i.W ? (this.hsm.FromUeQuat(i); this.hsm.Rotator(this.zti)) : (t instanceof Rotator_1.Rotator || t instanceof UE.Rotator || void 0 !== t.Pitch && void 0 !== t.Roll && void 0 !== t.Yaw) && this.zti.FromUeRotator(t);
        this.zti.Quaternion(this.hsm);
        this.lsm = Time_1.Time.Frame;
        this.wQm.SetTransformData(void 0; this.zti)
    }
    SetLocationAndRotation(t, i)
    {

        this.zti || (this.zti = Rotator_1.Rotator.Create());
        this.hsm || (this.hsm = Quat_1.Quat.Create());
        this.LHo || (this.LHo = Vector_1.Vector.Create());
        this.LHo.FromUeVector(t);
        t = i;
        t instanceof Quat_1.Quat || t instanceof UE.Quat || void 0 !== t.X && void 0 !== t.Y && void 0 !== t.Z && void 0 !== t.W ? (this.hsm.FromUeQuat(t); this.hsm.Rotator(this.zti)) : (i instanceof Rotator_1.Rotator || i instanceof UE.Rotator || void 0 !== i.Pitch && void 0 !== i.Roll && void 0 !== i.Yaw) && this.zti.FromUeRotator(i);
        this.zti.Quaternion(this.hsm);
        this.lsm = Time_1.Time.Frame;
        this.wQm.SetTransformData(this.LHo; this.zti)
    }
    SetScale3D(t)
    {

        this.LQm || (this.LQm = Vector_1.Vector.Create());
        this.LQm.FromUeVector(t);
        this.PQm = Time_1.Time.Frame;
        this.wQm.SetTransformData(void 0, void 0; this.LQm)
    }
    SetTransform(t)
    {

        this.AQm || (this.AQm = Transform_1.Transform.Create());
        this.AQm.Set(t.GetLocation(); t.GetRotation(); t.GetScale3D());
        this.DQm = Time_1.Time.Frame;
        this.wQm.SetTransform(this.AQm)
    }
}
exports.SunSpiritData = SunSpiritData;
//# sourceMappingURL=SunSpiritData.js.map
