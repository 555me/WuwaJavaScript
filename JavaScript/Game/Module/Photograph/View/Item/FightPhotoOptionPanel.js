"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoOptionPanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FightPhotoFilterPanel_1 = require("./FightPhotoFilterPanel"),
    FightPhotoFramePanel_1 = require("./FightPhotoFramePanel"),
    FightPhotoMissionPanel_1 = require("./FightPhotoMissionPanel"),
    FightPhotoSettingPanel_1 = require("./FightPhotoSettingPanel"),
    FightPhotoTabItem_1 = require("./FightPhotoTabItem");
class FightPhotoOptionPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Xzd = [], this.Yzd = new Map, this.B7t = void 0, this.Xut = void 0, this.kD0 =
            void 0, this.qD0 = void 0, this.zyf = void 0, this.TDe = void 0, this.Hwn = () => {
                var t = new FightPhotoTabItem_1.FightPhotoTabItem;
                return t.OnToggleClick = this.n81, t
            }, this.n81 = t => {
                this.B7t.SelectGridProxyByKey(t), this.QF1(t)
            }, this.zzd = t => {
                this.Jzd(!t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIExtendToggle],
            [9, UE.UIItem],
            [10, UE.UIText]
        ], this.BtnBindInfo = [
            [8, this.zzd]
        ]
    }
    async OnBeforeStartAsync() {
        this.Xut = new FightPhotoMissionPanel_1.FightPhotoMissionPanel, this.kD0 = new FightPhotoFilterPanel_1
            .FightPhotoFilterPanel, this.qD0 = new FightPhotoSettingPanel_1.FightPhotoSettingPanel, this.zyf =
            new FightPhotoFramePanel_1.FightPhotoFramePanel;
        var t = this.GetItem(3),
            t = (await Promise.all([this.Xut.CreateThenShowByResourceIdAsync("PnlBattlePhotoMission", t), this
                .kD0.CreateThenShowByResourceIdAsync("PnlBattlePhotoFilter", t), this.qD0
                .CreateThenShowByResourceIdAsync("PnlBattlePhotoSetting", t), this.zyf
                .CreateThenShowByResourceIdAsync("PnlBattlePhotoFrame", t)
            ]), this.B7t = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.Hwn, this
                .GetItem(2)
                .GetOwner(), !0), ModelManager_1.ModelManager.FightPhotoModel),
            i = t.GetTabList(),
            t = (await this.B7t.RefreshByDataAsync(i), t.SelectedTab),
            t = void 0 === t ? 0 : Math.max(0, i.indexOf(t)),
            i = (this.B7t.SelectGridProxy(t), this.QF1(i[t]), this.GetItem(4)
                ?.SetUIActive(!1), void 0 !== ControllerHolder_1.ControllerHolder.PhotographController
                .CurrentBtNode);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i ? "FightPhoto_Mission_Progress" :
            "FightPhoto_NoMission")
    }
    QF1(t) {
        ModelManager_1.ModelManager.FightPhotoModel.SelectedTab = t, this.Xut?.SetUiActive(1 === t), this.kD0
            ?.SetUiActive(2 === t), this.qD0?.SetUiActive(3 === t), this.zyf?.SetUiActive(4 === t)
    }
    OnBeforeShow() {
        this.kot()
    }
    kot() {
        this.xHe(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.eX0()
        }, 1e3)
    }
    eX0() {
        var t, i = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        i && i.InProgress && (t = ModelManager_1.ModelManager.FightPhotoModel, this.GetItem(7)
            ?.SetUIActive(!t.CheckRoleInCamera(i.PhotographCondition)), this.GetItem(6)
            ?.SetUIActive(t.CheckPhotographCondition(i.PhotographCondition)))
    }
    OnBeforeHide() {
        this.xHe(), this.Jzd(!0)
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    Jzd(t) {
        var i, e;
        0 === this.Xzd.length && (i = CommonParamById_1.configCommonParamById.GetIntConfig(
                "FightPhotoHideMonsterDistance"), ModelManager_1.ModelManager.CreatureModel
            .GetEntitiesInRange(i, 192, this.Xzd));
        for (const o of this.Xzd) o.Valid && o.Entity?.Valid && o.Entity.Active !== t && (t ? (e = this.Yzd.get(
            o)) && (o.Entity.Enable(e, "FightPhotoOptionPanel.OnHideMonsterToggleClick"), this.Yzd
            .delete(o)) : (e = o.Entity.Disable(
            "[FightPhotoOptionPanel.OnHideMonsterToggleClick] state为false"), this.Yzd.set(o, e)))
    }
    RefreshCondition() {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode,
            t = (t && t.InProgress || (this.GetItem(6)
                    ?.SetUIActive(!1), this.GetItem(7)
                    ?.SetUIActive(!1)), this.Xut?.RefreshCondition(), ControllerHolder_1.ControllerHolder
                .PhotographController.GetSavedFightPhotos()
                .length);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "FightPhoto_FinishedNum", t, 3)
    }
    RefreshTip() {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.IsFinishCurrentBtNode(),
            t = (this.GetItem(4)
                ?.SetUIActive(t), ControllerHolder_1.ControllerHolder.PhotographController
                .IsFightPhotoCanSettle() ? "PrefabTextItem_4294734977_Text" : "FightPhotoFinishTips");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t)
    }
    SetTipVisible(t) {
        this.GetItem(4)
            ?.SetUIActive(t)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (0 !== t.length) {
            if ("HideEnemy" === t[0]) {
                var i = this.GetExtendToggle(8)
                    ?.GetRootComponent(),
                    e = this.GetGuideUiItem("2");
                if (i && e) return [i, e]
            }
            return "FightPhotoTab" === t[0] && (i = Number(t[1]), e = this.B7t?.GetItemByIndex(i - 1)) ? [e,
                e] : void 0
        }
    }
}
exports.FightPhotoOptionPanel = FightPhotoOptionPanel;
//# sourceMappingURL=FightPhotoOptionPanel.js.map
