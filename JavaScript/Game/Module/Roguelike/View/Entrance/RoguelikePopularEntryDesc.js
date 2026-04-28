"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePopularEntryDesc = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikePopularEntryDesc extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OverviewId = 0, this.fKC = "", this.SPe = void 0, this.CKC = void 0, this.pKC = void 0, this.ShowState = !0, this.vKC = !1, this.yKC = CommonParamById_1.configCommonParamById.GetFloatConfig("RoguelikeEntryDescTweenTime") ?? .1, this.SKC = 0, this.EH1 = void 0, this.MKC = t => {
            this.x_t(MathUtils_1.MathUtils.Clamp(t, 0, 1), this.ShowState)
        }, this.Mmu = () => {
            this.vKC && (this.EKC(), this.ShowState) && this.SPe?.PlayOrReplaySequenceByName("Start")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISizeControlByOther],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.pKC = (0, puerts_1.toManualReleaseDelegate)(this.MKC)
    }
    OnBeforeDestroy() {
        this.fxC(), this.IKC(), (0, puerts_1.releaseManualReleaseDelegate)(this.MKC)
    }
    x_t(t, e) {
        e = this.SKC * (e ? t : 1 - t);
        this.RootItem?.SetHeight(e)
    }
    O1a() {
        this.GetUiSizeControlByOther(0).SetEnable(!1), this.fxC(), this.CKC = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.pKC, 0, 1, this.yKC), this.CKC && (this.CKC.SetEase(14), this.CKC.OnCompleteCallBack.Bind(this.Mmu)), this.vKC = !0
    }
    EKC() {
        this.vKC = !1, this.RootItem.SetAlpha(1), this.x_t(1, this.ShowState), this.GetUiSizeControlByOther(0).SetEnable(!0), this.SetUiActive(this.ShowState)
    }
    fxC() {
        this.CKC && (this.CKC.Kill(), this.CKC = void 0)
    }
    Refresh(t, e, i) {
        this.OverviewId = t;
        t = ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel();
        this.ShowState = t.GetOverviewIdActiveState(this.OverviewId), this.Cl(!1), this.SetUiActive(this.ShowState)
    }
    Cl(e) {
        var i = ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel(),
            s = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueHotEntryOverviewConfig(this.OverviewId);
        if (s) {
            let t = "";
            var r = s.Type,
                h = (1 === r ? t = s.Desc.at(0) ?? "" : 2 === r && (r = i.GetEntriesOverviewIdCount(this.OverviewId), t = s.Desc.at(Math.max(0, r - 1)) ?? ""), []),
                a = i.GetEntriesOverviewIdParam(this.OverviewId),
                o = s.ParamShowPercent;
            for (let t = 0; t < a.length; t++) {
                var n = a[t] / 1e4,
                    _ = o.at(t) ?? !0;
                h.push((_ ? 100 * n : n).toString())
            }
            StringUtils_1.StringUtils.IsEmpty(t) || (r = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t), ...h)) !== this.fKC && (this.fKC = r, this.GetText(1).SetText(r), e && this.SPe?.PlayLevelSequenceByName("Start"), this.SKC = this.GetRootItem().GetHeight())
        }
    }
    yri(t, e) {
        if (this.ShowState = t) {
            if (this.Cl(!1), !e) return this.SetUiActive(!0), void this.SPe?.PlayOrReplaySequenceByName("Start");
            this.RootItem.SetAlpha(0), this.SetUiActive(!0)
        } else this.SPe?.PlayOrReplaySequenceByName("Close");
        this.O1a()
    }
    Usi(t) {
        t ? this.EH1 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.ShowState && this.Cl(!0)
        }, this.yKC * CommonDefine_1.MILLIONSECOND_PER_SECOND) : this.Cl(!0)
    }
    IKC() {
        TimerSystem_1.GameplayTimerSystem.Has(this.EH1) && (TimerSystem_1.GameplayTimerSystem.Remove(this.EH1), this.EH1 = void 0)
    }
    RefreshState(t, e) {
        t !== this.ShowState ? this.yri(t, e) : t && this.Usi(e)
    }
    Reset() {
        this.Mmu(), this.IKC()
    }
}
exports.RoguelikePopularEntryDesc = RoguelikePopularEntryDesc;
//# sourceMappingURL=RoguelikePopularEntryDesc.js.map