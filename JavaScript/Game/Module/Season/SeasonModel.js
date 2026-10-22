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
        this.jfv = void 0;
        this.$fv = void 0;
        this.kke = 0;
        this.Wfv = void 0;
        this.WNv = void 0;
        this.Kfv = 0;
        this.Qfv = void 0;
        this.Xfv = void 0;
        this.Yfv = void 0;
        this.zfv = [];
        this.Jfv = new Map;
        this.Zfv = new Set;
        this.eCv = new Set
    }
    get IsMaterialReady()
    {
        return !!this.jfv?.IsValid()
    }
    get MaterialAsset()
    {
        return this.jfv
    }
    get TimelineParamName()
    {
        return this.$fv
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
        return this.Wfv
    }
    set LastWrittenValue(e)
    {
        this.Wfv = e
    }
    get LastReportedSeason()
    {
        return this.WNv
    }
    set LastReportedSeason(e)
    {
        this.WNv = e
    }
    get DriverPhase()
    {
        return this.Kfv
    }
    set DriverPhase(e)
    {
        this.Kfv = e
    }
    get LoopConfig()
    {
        return this.Qfv
    }
    set LoopConfig(e)
    {
        var t;
        (this.Qfv = e) ? ((t = [])[0] = e.SpringConfig, t[1] = e.SummerConfig, t[2] = e.AutumnConfig, t[3] = e.WinterConfig; this.Xfv = t) : this.Xfv = void 0
    }
    get LoopConfigByIndex()
    {
        return this.Xfv
    }
    get LoopState()
    {
        return this.Yfv
    }
    set LoopState(e)
    {
        this.Yfv = e
    }
    get SwitchQueue()
    {
        return this.zfv
    }
    get ActiveAreaIds()
    {
        return this.Zfv
    }
    RegisterVolume(e)
    {
        var t;
        s = e.SeasonAreaId;
        0 !== s && ((t = this.Jfv.get(s)) && t !== e && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Season", 19, "同一 SeasonAreaId 配到多个 volume", ["areaId", s]); this.Jfv.set(s, e))
    }
    UnregisterVolume(e)
    {
        var t = e.SeasonAreaId;
        0 !== t && this.Jfv.get(t) === e && this.Jfv.delete(t)
    }
    IsAreaActive(e)
    {
        return this.Zfv.has(e)
    }
    ActivateArea(e)
    {
        0 !== e && this.Zfv.add(e)
    }
    DeactivateArea(e)
    {
        0 !== e && this.Zfv.delete(e)
    }
    MarkPlayerInside(e)
    {
        0 !== e && this.eCv.add(e)
    }
    MarkPlayerOutside(e)
    {
        0 !== e && this.eCv.delete(e)
    }
    IsPlayerInside(e)
    {
        return this.eCv.has(e)
    }
    PushSwitchJob(e, t, s, i)
    {
        this.zfv.push(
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
        return this.zfv[0]
    }
    PopSwitchHead()
    {
        return this.zfv.shift()
    }
    ClearSwitchQueue()
    {
        this.PYv(!1);
        this.zfv.length = 0
    }
    ResetRuntime()
    {
        this.PYv(!1);
        this.Kfv = 0;
        this.Qfv = void 0;
        this.Xfv = void 0;
        this.Yfv = void 0;
        this.zfv.length = 0;
        this.Jfv.clear();
        this.Zfv.clear();
        this.eCv.clear()
    }
    PYv(e)
    {
        for (const s of this.zfv)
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
            e?.IsValid() ? (this.jfv = e; this.$fv = FNameUtil_1.FNameUtil.GetDynamicFName(SeasonDefine_1.SEASON_TIMELINE_PARAM_NAME), (e = GlobalData_1.GlobalData.GameInstance?.GetWorld()) && (this.kke = UE.KismetMaterialLibrary.GetScalarParameterValue(e; this.jfv; this.$fv); this.Wfv = this.kke)) : Log_1.Log.CheckError() && Log_1.Log.Error("Season", 19, "MPC加载失败", ["Path", SeasonDefine_1.SEASON_MPC_PATH])
        }), !0
    }
    OnLeaveLevel()
    {
        return this.ResetRuntime(), !0
    }
    OnClear()
    {
        return this.ResetRuntime();
        this.jfv = void 0, !(this.$fv = void 0)
    }
}
exports.SeasonModel = SeasonModel;
//# sourceMappingURL=SeasonModel.js.map
