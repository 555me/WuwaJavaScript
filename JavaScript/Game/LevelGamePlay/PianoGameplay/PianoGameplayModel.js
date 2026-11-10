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
        this.PtS = void 0;
        this.cmS = void 0;
        this.AtS = void 0;
        this.DtS = void 0;
        this.UtS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.xtS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.BtS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.ktS = 0;
        this.GtS = 0;
        this.qtS = !1;
        this.OtS = void 0;
        this.FtS = void 0;
        this.dmS = void 0;
        this.mmS = void 0;
        this.gmS = void 0;
        this.fmS = void 0;
        this.BtnPianoItemList = [];
        this.sOS = 0;
        this.ADM = !1;
        this.UDM = void 0;
        this.BDM = !1
    }
    get PianoGameplaySetting()
    {
        return this.PtS
    }
    get SplitScreenBpClass()
    {
        return this.AtS
    }
    get SplitScreenMaterial()
    {
        return this.DtS
    }
    get SplineComponent()
    {
        return this.dmS
    }
    get SplineLength()
    {
        return this.mmS
    }
    get PianoGameplayAlphaPositionCurve()
    {
        return this.cmS
    }
    get UiTextDebugFixedDuration()
    {
        return this.UDM
    }
    get UiTextDebugEnable()
    {
        return this.ADM
    }
    get UiTextDebugShowWidthHeightRatio()
    {
        return this.BDM
    }
    set GameplayStage(e)
    {
        this.sOS = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoGameplayModel] 玩法阶段变化", ["stage", e.toString()]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPianoGameplayStageChanged, e)
    }
    get GameplayStage()
    {
        return this.sOS
    }
    LoadPianoGameplaySetting()
    {
        if (!this.PtS && !this.qtS)
        {
            this.qtS = !0;
            const i = this.ktS;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PianoGameplaySetting_C", () =>
            {
                if (i === this.ktS)
                {
                    let t = !1;
                    var e = ResourceSystem_1.ResourceSystem.LoadAsync(PianoGameplayDefine_1.PIANO_GAMEPLAY_SETTING_DA_PATH, UE.BP_PianoGameplaySetting_C; e =>
                    {
                        t = !0;
                        i === this.ktS && (this.UtS = ResourceSystem_1.ResourceSystem.InvalidId; this.qtS = !1; this.PtS = e; this.cmS = this.PianoGameplaySetting?.FlowMaskAlphaPositionCurve)
                    });
                    t || e === ResourceSystem_1.ResourceSystem.InvalidId || (this.UtS = e)
                }
            })
        }
    }
    async NtS()
    {
        if (!this.AtS && this.PtS)
        {
            if (this.OtS) return this.OtS.Promise;
            const i = new CustomPromise_1.CustomPromise;
            s = (this.OtS = i; this.GtS);
            let t = !1;
            var e = ResourceSystem_1.ResourceSystem.LoadAsync(this.PtS.SplitScreenView.ToAssetPathName(), UE.Class; e =>
            {
                t = !0;
                s === this.GtS && (this.xtS = ResourceSystem_1.ResourceSystem.InvalidId; this.OtS = void 0; this.AtS = e);
                i.SetResult()
            });
            return t || e === ResourceSystem_1.ResourceSystem.InvalidId || (this.xtS = e), i.Promise
        }
    }
    async VtS()
    {
        if (!this.DtS && this.PtS)
        {
            if (this.FtS) return this.FtS.Promise;
            const i = new CustomPromise_1.CustomPromise;
            s = (this.FtS = i; this.GtS);
            let t = !1;
            var e = ResourceSystem_1.ResourceSystem.LoadAsync(this.PtS.SplitScreenUIMaterial.ToAssetPathName(), UE.Material; e =>
            {
                t = !0;
                s === this.GtS && (this.BtS = ResourceSystem_1.ResourceSystem.InvalidId; this.FtS = void 0; this.DtS = e);
                i.SetResult()
            });
            return t || e === ResourceSystem_1.ResourceSystem.InvalidId || (this.BtS = e), i.Promise
        }
    }
    EnterGameplay()
    {
        var e = [];
        return e.push(this.NtS()), e.push(this.VtS()), e
    }
    ExitGameplay()
    {
        ++this.GtS;
        this.xtS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.xtS); this.xtS = ResourceSystem_1.ResourceSystem.InvalidId);
        this.BtS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.BtS); this.BtS = ResourceSystem_1.ResourceSystem.InvalidId);
        this.OtS?.SetResult();
        this.FtS?.SetResult();
        this.OtS = void 0;
        this.FtS = void 0;
        this.AtS = void 0, (this.DtS = void 0) !== this.gmS && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.gmS; this.fmS);
        this.gmS = void 0;
        this.fmS = void 0;
        this.dmS = void 0;
        this.mmS = 0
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
        return ++this.ktS;
        this.UtS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.UtS); this.UtS = ResourceSystem_1.ResourceSystem.InvalidId);
        this.qtS = !1;
        this.ExitGameplay(), (this.PtS = void 0) !== this.gmS && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.gmS; this.fmS);
        this.gmS = void 0;
        this.fmS = void 0;
        this.dmS = void 0;
        this.mmS = 0, !(this.BDM = !1)
    }
    SetSplineComponent(e, t)
    {
        var i = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(e, t);
        i ? (this.dmS = i; this.gmS = e; this.fmS = t; this.mmS = i.GetSplineLength()) : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[SetSplineComponent] 获取样条组件失败", ["splineId", e], ["Id", t])
    }
    SetUiTextDebugEnable(e, t)
    {
        this.ADM = e;
        this.UDM = 1e3 * t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration, e; this.UDM)
    }
    SetUiTextDebugShowWidthHeightRatio(e)
    {
        this.BDM = e
    }
}
exports.PianoGameplayModel = PianoGameplayModel;
//# sourceMappingURL=PianoGameplayModel.js.map
