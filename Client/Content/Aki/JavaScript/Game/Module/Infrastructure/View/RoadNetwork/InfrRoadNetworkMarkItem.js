"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrRoadNetworkMarkItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine");
class InfrRoadNetworkMarkItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.U4m = 0, this.klf = !1, this.MXf = 0, this.Hea = void 0, this.aVm = void 0, this.Olf = void 0, this.JRf = void 0, this.hVm = () => {
            this.aVm?.(this.U4m)
        }, this.yct = t => {
            "Finish" === t ? (this.Olf?.(), this.Olf = void 0) : "Unlock" === t && (this.JRf?.(), this.JRf = void 0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UIItem],
            [7, UE.UINiagara],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.hVm]
        ]
    }
    get Lo() {
        return ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigById(this.U4m)
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea.BindSequenceCloseEvent(this.yct)
    }
    OnAfterShow() {
        this.klf || this.Hea?.PlayLevelSequenceByName("Start")
    }
    Refresh(t) {
        this.U4m = t, this.zhu(), this.lVm(), this.PKt()
    }
    zhu() {
        var t;
        ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(this.U4m)?.Status !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress ? this.GetSprite(5).SetUIActive(!1) : (t = this.Lo.Difficulty, t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourceConfig(InfrastructureDefine_1.difficultySpriteResourceId[t]).Path, this.SetSpriteByPath(t, this.GetSprite(5), !0))
    }
    lVm() {
        var t = ModelManager_1.ModelManager.InfrastructureModel,
            e = t.GetRoadDataByRoadId(this.U4m);
        this.GetSprite(4).SetUIActive(!1), this.GetSprite(3).SetUIActive(!1), e && e?.Status !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock ? t.TracedRoadId === this.U4m ? this.GetSprite(3).SetUIActive(!0) : t.RecommendRoadId === this.U4m && this.GetSprite(4).SetUIActive(!0) : (this.GetItem(2).SetUIActive(!1), this.GetItem(1).SetUIActive(!0), this.Hea?.PlayLevelSequenceByName("LockState"))
    }
    PKt() {
        var t = ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(this.U4m)?.Status ?? Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock,
            e = (t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock ? (this.GetItem(8).SetUIActive(!0), this.GetUiNiagara(7).SetUIActive(!1)) : t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete ? this.klf && this.MXf === this.U4m || (this.GetItem(8).SetUIActive(!1), this.GetItem(2).SetUIActive(!0), this.GetItem(1).SetUIActive(!0), this.GetUiNiagara(7).SetUIActive(!0), this.GetItem(6).SetUIActive(!0)) : (this.GetItem(8).SetUIActive(!1), this.GetUiNiagara(7).SetUIActive(!0)), ModelManager_1.ModelManager.InfrastructureModel.GetRoadMaterialEnough(this.U4m));
        this.GetItem(9).SetUIActive(e && t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress)
    }
    SetOnClickToggleCb(t) {
        this.aVm = t
    }
    SetSelected(t) {
        this.GetExtendToggle(0).SetToggleState(t ? 1 : 0), t && this.aVm?.(this.U4m)
    }
    SetNeedPlayFinishSeq(t, e) {
        this.klf = t, this.MXf = e
    }
    ShowMarkFinish(t) {
        this.klf = !1, this.PKt(), this.Hea?.PlayLevelSequenceByName("Finish"), this.Olf = t
    }
    ShowMarkUnlock(t) {
        ModelManager_1.ModelManager.InfrastructureModel.SetUnlockRoadMarkPlaySeq(this.U4m), this.Hea?.PlayLevelSequenceByName("Unlock"), this.JRf = t
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e = this.GetExtendToggle(0)?.GetRootComponent();
        return e ? [e, e] : void 0
    }
}
exports.InfrRoadNetworkMarkItem = InfrRoadNetworkMarkItem;
//# sourceMappingURL=InfrRoadNetworkMarkItem.js.map