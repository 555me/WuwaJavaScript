"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SeasonModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../GlobalData");
SeasonDefine_1 = require("./SeasonDefine");
class SeasonModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Xuv = void 0;
        this.Yuv = void 0;
        this.kke = 0;
        this.zuv = void 0;
        this.RUv = void 0;
        this.Juv = 0;
        this.Zuv = void 0;
        this.ecv = void 0;
        this.tcv = void 0;
        this.icv = [];
        this.rcv = new Map;
        this.ocv = new Set;
        this.ncv = new Set
    }
    get IsMaterialReady()
    {
        return !!this.Xuv?.IsValid()
    }
    get MaterialAsset()
    {
        return this.Xuv
    }
    get TimelineParamName()
    {
        return this.Yuv
    }
    get CurrentValue()
    {
        return this.kke
    }
    set CurrentValue(e)
    {
        this.kke = e
    }
    get LastWrittenValue()
    {
        return this.zuv
    }
    set LastWrittenValue(e)
    {
        this.zuv = e
    }
    get LastReportedSeason()
    {
        return this.RUv
    }
    set LastReportedSeason(e)
    {
        this.RUv = e
    }
    get DriverPhase()
    {
        return this.Juv
    }
    set DriverPhase(e)
    {
        this.Juv = e
    }
    get LoopConfig()
    {
        return this.Zuv
    }
    set LoopConfig(e)
    {
        var t;
        (this.Zuv = e) ? ((t = [])[0] = e.SpringConfig, t[1] = e.SummerConfig, t[2] = e.AutumnConfig, t[3] = e.WinterConfig; this.ecv = t) : this.ecv = void 0
    }
    get LoopConfigByIndex()
    {
        return this.ecv
    }
    get LoopState()
    {
        return this.tcv
    }
    set LoopState(e)
    {
        this.tcv = e
    }
    get SwitchQueue()
    {
        return this.icv
    }
    get ActiveAreaIds()
    {
        return this.ocv
    }
    RegisterVolume(e)
    {
        var t;
        s = e.SeasonAreaId;
        0 !== s && ((t = this.rcv.get(s)) && t !== e && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Season", 19, "同一 SeasonAreaId 配到多个 volume", ["areaId", s]); this.rcv.set(s, e))
    }
    UnregisterVolume(e)
    {
        var t = e.SeasonAreaId;
        0 !== t && this.rcv.get(t) === e && this.rcv.delete(t)
    }
    IsAreaActive(e)
    {
        return this.ocv.has(e)
    }
    ActivateArea(e)
    {
        0 !== e && this.ocv.add(e)
    }
    DeactivateArea(e)
    {
        0 !== e && this.ocv.delete(e)
    }
    MarkPlayerInside(e)
    {
        0 !== e && this.ncv.add(e)
    }
    MarkPlayerOutside(e)
    {
        0 !== e && this.ncv.delete(e)
    }
    IsPlayerInside(e)
    {
        return this.ncv.has(e)
    }
    PushSwitchJob(e, t, s, i)
    {
        this.icv.push(
        {
            TargetSeason: e.Season,
            TargetValue: t,
            Speed: e.TransitionSpeed,
            RemainDistance: s,
            OnComplete: i
        })
    }
    PeekSwitchHead()
    {
        return this.icv[0]
    }
    PopSwitchHead()
    {
        return this.icv.shift()
    }
    ClearSwitchQueue()
    {
        this.R4v(!1);
        this.icv.length = 0
    }
    ResetRuntime()
    {
        this.R4v(!1);
        this.Juv = 0;
        this.Zuv = void 0;
        this.ecv = void 0;
        this.tcv = void 0;
        this.icv.length = 0;
        this.rcv.clear();
        this.ocv.clear();
        this.ncv.clear()
    }
    R4v(e)
    {
        for (const s of this.icv)
        {
            var t = s.OnComplete;
            if (t)
            {
                s.OnComplete = void 0;
                try
                {
                    t(e)
                }
                catch (e)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Season", 19, "切换回调抛异常", ["error", e?.message ?? String(e)])
                }
            }
        }
    }
    OnInit()
    {
        return ResourceSystem_1.ResourceSystem.LoadAsync(SeasonDefine_1.SEASON_MPC_PATH, UE.MaterialParameterCollection; e =>
        {
            e?.IsValid() ? (this.Xuv = e; this.Yuv = FNameUtil_1.FNameUtil.GetDynamicFName(SeasonDefine_1.SEASON_TIMELINE_PARAM_NAME), (e = GlobalData_1.GlobalData.GameInstance?.GetWorld()) && (this.kke = UE.KismetMaterialLibrary.GetScalarParameterValue(e; this.Xuv; this.Yuv); this.zuv = this.kke)) : Log_1.Log.CheckError() && Log_1.Log.Error("Season", 19, "MPC加载失败", ["Path", SeasonDefine_1.SEASON_MPC_PATH])
        }), !0
    }
    OnLeaveLevel()
    {
        return this.ResetRuntime(), !0
    }
    OnClear()
    {
        return this.ResetRuntime();
        this.Xuv = void 0, !(this.Yuv = void 0)
    }
}
exports.SeasonModel = SeasonModel;
//# sourceMappingURL=SeasonModel.js.map
