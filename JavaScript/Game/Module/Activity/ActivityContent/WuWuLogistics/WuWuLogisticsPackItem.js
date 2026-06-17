"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsPackItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class WuWuLogisticsPackItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AQo = 0, this.NTt = () => {}, this.Hea = void 0, this.jYe = () => {
            this.NTt?.(this.AQo)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UITexture],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    SetPackToggleInteractive(e) {
        this.GetExtendToggle(0)
            ?.SetSelfInteractive(e)
    }
    Refresh(e, t, i) {
        this.AQo = e, this.SetToggleSelect(t);
        e = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetTaskPackageById(this.AQo), e && this.GetText(5)
            ?.ShowTextNew(e.Title), t = "SP_TurntableNormal_Index0" + this.AQo, e = ConfigManager_1
            .ConfigManager.UiResourceConfig.GetResourcePath(t), this.SetSpriteByPath(e, this.GetSprite(4), !1),
            this.Anp(), this.PlaySequencePurely(), t = ActivityControllerHolder_1.ActivityControllerHolder
            .WuWuLogisticsActivityController.GetActivityData(), e = t?.TargetPackChildTaskHasReceiveReward(this
                .AQo) || t?.TargetPackHasReceiveReward(this.AQo);
        this.GetItem(9)
            ?.SetUIActive(e)
    }
    Anp() {
        var e = this.GetItem(1),
            t = this.GetItem(2),
            i = this.GetItem(3),
            r = this.GetTexture(8),
            s = this.GetSprite(7),
            o = this.GetItem(6),
            h = (e?.SetUIActive(!1), t?.SetUIActive(!1), i?.SetUIActive(!1), r?.SetUIActive(!1), s?.SetUIActive(
                    !1), o?.SetUIActive(!1), ActivityControllerHolder_1.ActivityControllerHolder
                .WuWuLogisticsActivityController.ActivityId),
            h = ModelManager_1.ModelManager.ActivityModel.GetActivityById(h);
        h && h.GetTaskPackById(this.AQo) && (h.TargetPackIsFullyRewarded(this.AQo) ? (i?.SetUIActive(!0), o
            ?.SetUIActive(!0), s?.SetUIActive(!0)) : h.IsPackUnlocked(this.AQo) ? (t?.SetUIActive(!0), o
            ?.SetUIActive(!1)) : (o?.SetUIActive(!0), e?.SetUIActive(!0), r?.SetUIActive(!0)))
    }
    OnSelected(e) {
        this.SetToggleSelect(!0)
    }
    OnDeselected(e) {
        this.SetToggleSelect(!1)
    }
    SetToggleSelect(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, !1);
        var t = this.GetSprite(4),
            i = t.changeColor;
        t.SetChangeColor(e, i)
    }
    PlaySequencePurely() {
        this.Hea?.IsPlayingSequence("Loop") || this.Hea?.PlayLevelSequenceByName("Loop")
    }
}
exports.WuWuLogisticsPackItem = WuWuLogisticsPackItem;
//# sourceMappingURL=WuWuLogisticsPackItem.js.map
