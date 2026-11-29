"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoGameplayModel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
PianoGameplayDefine_1 = require("./PianoGameplayDefine");
class PianoGameplayModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.CnS = void 0;
        this.mpS = void 0;
        this.pnS = void 0;
        this.vnS = void 0;
        this.ynS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.SnS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.MnS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.EnS = 0;
        this.InS = 0;
        this.TnS = !1;
        this.RnS = void 0;
        this.LnS = void 0;
        this.gpS = void 0;
        this.fpS = void 0;
        this.CpS = void 0;
        this.ppS = void 0;
        this.BtnPianoItemList = [];
        this.ZjS = 0;
        this.U$M = !1;
        this.B$M = void 0;
        this.x$M = !1
    }
    get PianoGameplaySetting()
    {
        return this.CnS
    }
    get SplitScreenBpClass()
    {
        return this.pnS
    }
    get SplitScreenMaterial()
    {
        return this.vnS
    }
    get SplineComponent()
    {
        return this.gpS
    }
    get SplineLength()
    {
        return this.fpS
    }
    get PianoGameplayAlphaPositionCurve()
    {
        return this.mpS
    }
    get UiTextDebugFixedDuration()
    {
        return this.B$M
    }
    get UiTextDebugEnable()
    {
        return this.U$M
    }
    get UiTextDebugShowWidthHeightRatio()
    {
        return this.x$M
    }
    set GameplayStage(e)
    {
        this.ZjS = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoGameplayModel] 玩法阶段变化", ["stage", e.toString()]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPianoGameplayStageChanged, e)
    }
    get GameplayStage()
    {
        return this.ZjS
    }
    LoadPianoGameplaySetting()
    {
        if (!this.CnS && !this.TnS)
        {
            this.TnS = !0;
            const i = this.EnS;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PianoGameplaySetting_C", () =>
            {
                if (i === this.EnS)
                {
                    let t = !1;
                    var e = ResourceSystem_1.ResourceSystem.LoadAsync(PianoGameplayDefine_1.PIANO_GAMEPLAY_SETTING_DA_PATH, UE.BP_PianoGameplaySetting_C; e =>
                    {
                        t = !0;
                        i === this.EnS && (this.ynS = ResourceSystem_1.ResourceSystem.InvalidId; this.TnS = !1; this.CnS = e; this.mpS = this.PianoGameplaySetting?.FlowMaskAlphaPositionCurve)
                    });
                    t || e === ResourceSystem_1.ResourceSystem.InvalidId || (this.ynS = e)
                }
            })
        }
    }
    async wnS()
    {
        if (!this.pnS && this.CnS)
        {
            if (this.RnS) return this.RnS.Promise;
            const i = new CustomPromise_1.CustomPromise;
            s = (this.RnS = i; this.InS);
            let t = !1;
            var e = ResourceSystem_1.ResourceSystem.LoadAsync(this.CnS.SplitScreenView.ToAssetPathName(), UE.Class; e =>
            {
                t = !0;
                s === this.InS && (this.SnS = ResourceSystem_1.ResourceSystem.InvalidId; this.RnS = void 0; this.pnS = e);
                i.SetResult()
            });
            return t || e === ResourceSystem_1.ResourceSystem.InvalidId || (this.SnS = e), i.Promise
        }
    }
    async bnS()
    {
        if (!this.vnS && this.CnS)
        {
            if (this.LnS) return this.LnS.Promise;
            const i = new CustomPromise_1.CustomPromise;
            s = (this.LnS = i; this.InS);
            let t = !1;
            var e = ResourceSystem_1.ResourceSystem.LoadAsync(this.CnS.SplitScreenUIMaterial.ToAssetPathName(), UE.Material; e =>
            {
                t = !0;
                s === this.InS && (this.MnS = ResourceSystem_1.ResourceSystem.InvalidId; this.LnS = void 0; this.vnS = e);
                i.SetResult()
            });
            return t || e === ResourceSystem_1.ResourceSystem.InvalidId || (this.MnS = e), i.Promise
        }
    }
    EnterGameplay()
    {
        var e = [];
        return e.push(this.wnS()), e.push(this.bnS()), e
    }
    ExitGameplay()
    {
        ++this.InS;
        this.SnS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.SnS); this.SnS = ResourceSystem_1.ResourceSystem.InvalidId);
        this.MnS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MnS); this.MnS = ResourceSystem_1.ResourceSystem.InvalidId);
        this.RnS?.SetResult();
        this.LnS?.SetResult();
        this.RnS = void 0;
        this.LnS = void 0;
        this.pnS = void 0, (this.vnS = void 0) !== this.CpS && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.CpS; this.ppS);
        this.CpS = void 0;
        this.ppS = void 0;
        this.gpS = void 0;
        this.fpS = 0
    }
    AddPianoQteBtnItem(e)
    {
        this.BtnPianoItemList.push(e)
    }
    ClearPianoQteBtnItemList()
    {
        0 < this.BtnPianoItemList.length && this.BtnPianoItemList.splice(0; this.BtnPianoItemList.length)
    }
    OnClear()
    {
        return ++this.EnS;
        this.ynS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.ynS); this.ynS = ResourceSystem_1.ResourceSystem.InvalidId);
        this.TnS = !1;
        this.ExitGameplay(), (this.CnS = void 0) !== this.CpS && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.CpS; this.ppS);
        this.CpS = void 0;
        this.ppS = void 0;
        this.gpS = void 0;
        this.fpS = 0, !(this.x$M = !1)
    }
    SetSplineComponent(e, t)
    {
        var i = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(e, t);
        i ? (this.gpS = i; this.CpS = e; this.ppS = t; this.fpS = i.GetSplineLength()) : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[SetSplineComponent] 获取样条组件失败", ["splineId", e], ["Id", t])
    }
    SetUiTextDebugEnable(e, t)
    {
        this.U$M = e;
        this.B$M = 1e3 * t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration, e; this.B$M)
    }
    SetUiTextDebugShowWidthHeightRatio(e)
    {
        this.x$M = e
    }
}
exports.PianoGameplayModel = PianoGameplayModel;
//# sourceMappingURL=PianoGameplayModel.js.map
