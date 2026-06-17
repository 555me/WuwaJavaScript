"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KingShipAttributeItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../Util/LguiUtil");
class KingShipAttributeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ine = 0, this.$Xt = 0, this.XSu = 0, this.YSu = 0, this.rku = 0, this
            .CurrentCount = 0, this.HaveRefresh = !1, this.PFu = !1, this.xFu = !1, this.s2i = void 0, this
            .a2i = void 0, this.zSu = void 0, this.SPe = void 0, this.OnClickTipsCallBack = void 0, this.KXc = !
            1, this.XXc = !1, this.YXc = new Map, this.IsShowByKingShip = !1, this.nqe = () => {
                var t;
                this.ine && (this.GetItem(8)
                    .SetUIActive(!0), this.OnClickTipsCallBack?.(!0), this.SPe?.StopCurrentSequence(), this
                    .SPe?.PlayOrReplaySequenceByName("InfoIn"), t = ConfigManager_1.ConfigManager
                    .KingShipConfig.GetKingShipAttribute(this.ine), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(9), t.DesText))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [11, this.nqe]
        ]
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1), this.s2i = this.GetSprite(4), this.zSu = this.GetSprite(1), this.a2i = this
            .GetSprite(5), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(t => {
                "ArrowOut" === t && (this.XXc && (this.GetItem(2)
                    .SetUIActive(!1), this.XXc = !1), this.KXc) && (this.GetItem(3)
                    .SetUIActive(!1), this.KXc = !1)
            }), this.YSu = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "KingShipStaticAttributeChangeMoveSpeed") ?? 0, this.rku = CommonParamById_1
            .configCommonParamById.GetFloatConfig("KingShipValueUseBigEffect") ?? 0, this.GetItem(8)
            .SetUIActive(!1)
    }
    RefreshItem(t, i) {
        this.HaveRefresh = !0, this.ine = t.AttributeId, this.OnClickTipsCallBack = i;
        i = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipAttribute(t.AttributeId);
        this.SetSpriteByPath(i.Icon, this.GetSprite(0), !1), this.$Xt = t.MaxCount, this.XSu = t.MinCount, this
            .CurrentCount = t.Current, this.zSu?.SetFillAmount(this.CurrentCount / this.$Xt), this.a2i
            ?.SetFillAmount(0), this.s2i?.SetFillAmount(0)
    }
    SetIsShow(t) {
        this.IsShowByKingShip = t, this.GetItem(10)
            .SetUIActive(t), t && this.SPe?.PlayLevelSequenceByName("Start"), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnKingShipAttrItemSetShow, this.ine, t)
    }
    RefreshAttribute(t) {
        this.CurrentCount = this.CurrentCount + t, this.CurrentCount = MathUtils_1.MathUtils.Clamp(this
                .CurrentCount, this.XSu, this.$Xt), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KingShip", 5,
                "KingShip_Attribute", ["AttributeId:", this.ine], ["Value:", this.CurrentCount]), this.PFu = !1,
            this.xFu = !1, t < 0 ? (this.s2i?.SetFillAmount(this.zSu?.fillAmount ?? 0), this.zSu?.SetFillAmount(
                    this.CurrentCount / this.$Xt), this.zSu?.SetUIActive(!1), this.a2i?.SetFillAmount(0), this
                .PFu = !0) : (this.a2i?.SetFillAmount(this.zSu?.fillAmount ?? 0), this.zSu?.SetFillAmount(this
                    .CurrentCount / this.$Xt), this.zSu?.SetUIActive(!1), this.s2i?.SetFillAmount(0), this
                .xFu = !0)
    }
    RefreshBuffItem(t, i) {
        t && this.YXc.set(t, i)
    }
    RefreshUpDownItem() {
        let t = 0;
        if (this.YXc.size <= 0) this.SetDownItem(!1), this.SetUpItem(!1);
        else {
            for (var [i] of this.YXc) t += i;
            0 < t ? (this.SetUpItem(!0), this.SetDownItem(!1)) : (this.SetUpItem(!1), this.SetDownItem(!0))
        }
    }
    RefreshBuffRounds() {
        for (var [t, i] of this.YXc) {
            i = i - 1;
            i <= 0 ? this.YXc.delete(t) : this.YXc.set(t, i)
        }
    }
    SetDownItem(t) {
        this.GetItem(2)
            .IsUIActiveSelf() !== t && (this.SPe?.StopCurrentSequence(), t ? (this.GetItem(2)
                .SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("ArrowIn")) : (this.SPe
                ?.PlayLevelSequenceByName("ArrowOut"), this.XXc = !0))
    }
    SetUpItem(t) {
        this.GetItem(3)
            .IsUIActiveSelf() !== t && (this.SPe?.StopCurrentSequence(), t ? (this.GetItem(3)
                .SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("ArrowIn")) : (this.SPe
                ?.PlayLevelSequenceByName("ArrowOut"), this.KXc = !0))
    }
    SetAttributeItem(t, i = 0) {
        t && i ? (t = Math.abs(i) >= this.rku, this.GetItem(6)
                .SetUIActive(t), this.GetItem(7)
                .SetUIActive(!t), t ? (this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName(
                    "GLoop")) : (this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Loop"))) :
            (this.GetItem(6)
                .SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!1))
    }
    Update() {
        this.a2i && this.zSu && this.s2i && (this.PFu || this.xFu) && (this.xFu && (this.a2i.fillAmount < this
                .zSu.fillAmount ? (this.a2i.SetUIActive(!0), this.a2i.SetFillAmount(this.a2i?.fillAmount +
                    this.YSu)) : (this.zSu.SetUIActive(!0), this.a2i.SetUIActive(!1), this.xFu = !1)), this
            .PFu) && (this.s2i.fillAmount > this.zSu.fillAmount ? (this.s2i.SetUIActive(!0), this.s2i
            .SetFillAmount(this.s2i?.fillAmount - this.YSu)) : (this.zSu.SetUIActive(!0), this.s2i
            .SetUIActive(!1), this.PFu = !1))
    }
    CloseTipsItem() {
        this.GetItem(8)
            .SetUIActive(!1), this.OnClickTipsCallBack?.(!1), this.SPe?.StopCurrentSequence(), this.SPe
            ?.PlayOrReplaySequenceByName("InfoOut")
    }
    GetShowItem() {
        return this.GetItem(10)
    }
}
exports.KingShipAttributeItem = KingShipAttributeItem;
//# sourceMappingURL=KingShipAttributeItem.js.map
