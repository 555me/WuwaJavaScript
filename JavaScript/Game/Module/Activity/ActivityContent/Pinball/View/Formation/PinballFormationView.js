"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballFormationView = void 0;
const UE = require("ue"),
    PinballBattleSubController_1 = require("../../../../../../KuroSimpleCombat/PB/PinballBattleSubController"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballFormationItem_1 = require("./PinballFormationItem");
class PinballFormationView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Gze = [], this.yq = 0, this.NNC = [], this.VNC = !1, this.u8C = 0, this.tNm = () => {
            this.OpenParam.IsRestart ? ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.Restart(this.NNC) : PinballBattleSubController_1.PinballBattleSubController.RequestEnterInst(this.yq, this.VNC ? [] : this.NNC)
        }, this.HNC = () => {
            this.GetItem(8).SetUIActive(!0)
        }, this.jNC = () => {
            this.GetItem(8).SetUIActive(!1)
        }, this.$NC = () => {
            let i = this.yq;
            4 === ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.yq).Type && (i = ModelManager_1.ModelManager.PinballModel.ActivityData.GetDailyRandomLevelId()), ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenMonsterDetailView(i)
        }, this.WNC = i => {
            this.VNC ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PinballFilterTrailClickTips") : (ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList.push(...this.NNC), i = this.KNC(i), UiManager_1.UiManager.OpenView("PinballFormationSelectRoleView", i))
        }, this.QNC = i => {
            this.kNC(i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [14, UE.UIItem],
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UITexture],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UISprite],
            [15, UE.UIButtonComponent],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.tNm],
            [6, this.HNC],
            [9, this.jNC],
            [15, this.$NC]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [],
            t = this.GetItem(14),
            t = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, i.push(this.lqe.CreateThenShowByActorAsync(t.GetOwner())), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), new PinballFormationItem_1.PinballFormationItem),
            e = (i.push(t.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), new PinballFormationItem_1.PinballFormationItem),
            r = (i.push(e.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), new PinballFormationItem_1.PinballFormationItem);
        i.push(r.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), await Promise.all(i), t.OnClickRoleBtnCallBack = this.WNC, e.OnClickRoleBtnCallBack = this.WNC, r.OnClickRoleBtnCallBack = this.WNC, this.Gze.push(t), this.Gze.push(e), this.Gze.push(r)
    }
    OnStart() {
        var i = this.OpenParam;
        this.yq = i.LevelId, this.XNC(), this.FFf(), this.GetItem(8).SetUIActive(!1), this.GetSprite(13).SetUIActive(!1)
    }
    OnBeforeShow() {
        this.kNC(this.NNC)
    }
    XNC() {
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.yq);
        !i || i.TrailRole?.length <= 0 ? this.NNC = ModelManager_1.ModelManager.PinballModel.GetPinballLevelLastSelectedRoleList(i?.FormationGroup ?? 0) : (this.VNC = !0, this.NNC = i.TrailRole)
    }
    FFf() {
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.yq);
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "Pinball_Character_Team_reclevel", i.RecommendLevel), this.lqe?.SetTitleLocalText(i.Name))
    }
    KNC(i) {
        var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.yq);
        return {
            RoleList: ModelManager_1.ModelManager.PinballModel.GetPinballCanSelectRoleList(),
            RecommendRoleList: t?.RecommendRole ?? [],
            OnConfirm: this.QNC,
            OpenRole: i
        }
    }
    kNC(t) {
        this.NNC = t, this.u8C = t[0] ?? 0;
        for (let i = 0; i < this.Gze.length; i++) {
            var e = this.Gze[i];
            i >= t.length ? e.RefreshItem(0) : e.RefreshItem(t[i])
        }
        this.GetButton(3).SetSelfInteractive(0 < this.NNC.length), this.$Sn(), this.Oip(), this.c8C()
    }
    $Sn() {
        var i, t = ModelManager_1.ModelManager.PinballModel.GetPinballSelectRoleLevelAverage(this.NNC),
            e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.yq);
        e && t ? (i = 0 < this.NNC.length ? ModelManager_1.ModelManager.PinballModel.GetRoleLevel(this.NNC[0]) : 0, this.GetItem(4).SetUIActive(t < e.RecommendLevel), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i && i >= e.RecommendLevel ? "Pinball_Character_Team_AvgLevelLow" : "Pinball_Character_Team_LeaderLevelLow")) : this.GetItem(4).SetUIActive(!1)
    }
    Oip() {
        let i = !1;
        for (const t of this.NNC)
            if (ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(t).PinballClass.includes(3)) {
                i = !0;
                break
            } this.GetItem(16).SetUIActive(!i)
    }
    c8C() {
        var i, t;
        this.u8C ? (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(this.u8C)) && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSkillDisplayConfigById(i.SkillDisplayList[0])) && (this.GetButton(6).RootUIComp.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc, ...t.ValueList), this.SetTextureByPath(i.BigIcon, this.GetTexture(7))) : this.GetButton(6).RootUIComp.SetUIActive(!1)
    }
    async CloseMeAsync() {
        return this.OpenParam.IfReturnToPinballMainView && await ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenLevelViewByType(this.yq, !0), super.CloseMeAsync()
    }
}
exports.PinballFormationView = PinballFormationView;
//# sourceMappingURL=PinballFormationView.js.map