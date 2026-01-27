"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleTeamEditView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    MapRoguePanelFetter_1 = require("../../MapRogue/View/Components/MapRoguePanelFetter"),
    RogueBattleLinkItem_1 = require("../Component/RogueBattleLinkItem"),
    RogueBattleTeamEditSlot_1 = require("../Component/RogueBattleTeamEditSlot"),
    RogueBattleTeamEditTab_1 = require("../Component/RogueBattleTeamEditTab"),
    RogueBattleTeamRoleSelectView_1 = require("./RogueBattleTeamRoleSelectView"),
    MAX_FORMATION_NUM = 1;
class RogueBattleTeamEditView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PLu = void 0, this.Ivu = void 0, this.xLu = [], this.Ivt = void 0, this.wu1 = !1, this.tM1 = void 0, this.BT1 = () => {
            var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam);
            e && UiManager_1.UiManager.OpenView("RogueBattleEnvironmentBuffView", e.Data.Yr1?.Vy_)
        }, this.kT1 = () => {
            var e;
            this.wu1 || (e = new RogueBattleTeamRoleSelectView_1.RogueBattleTeamEditData(this.Ivt.GetSelectedIndex(), this.ULu), UiManager_1.UiManager.OpenView("RogueBattleTeamRoleSelectView", e))
        }, this.zo1 = e => {
            var t;
            this.wu1 || (t = new RogueBattleTeamRoleSelectView_1.RogueBattleTeamEditData(this.Ivt.GetSelectedIndex(), this.ULu), UiManager_1.UiManager.OpenView("RogueBattleTeamRoleSelectView", t))
        }, this.L1i = () => {
            var e = () => {
                if (!this.wu1) {
                    this.GetItem(9).SetUIActive(!0), this.tM1?.PlaySequencePurely("Progressing");
                    const t = this.OpenParam;
                    var e = new UiAsyncTask_1.UiAsyncTask("RogueBattleTeamEditView.OnClickBtnConfirm", async () => {
                        this.wu1 = !0, await ControllerHolder_1.ControllerHolder.RogueBattleController.SwitchFormationRequest(this.Ivt.GetSelectedIndex()), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, ModelManager_1.ModelManager.MapRogueModel.ExecuteOpData(t)
                    });
                    this.RunAsyncTask(e)
                }
            };
            const t = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
            var i = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(this.Ivt.GetSelectedIndex());
            !t.NotTipsInactiveLink && 0 === i.On1 && ModelManager_1.ModelManager.RogueBattleModel.IsAnyBondLinkCanActivate() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(348)).HasToggle = !0, i.ToggleTextKey = "RogueRes_LvlHint_Desc", i.FunctionMap.set(1, this.kT1), i.FunctionMap.set(2, e), i.SetToggleFunction(e => {
                t.NotTipsInactiveLink = e
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : e()
        }, this.pxu = () => !this.wu1, this.yqe = e => {
            e = EditFormationDefine_1.FORMATION_SPRITES[e], e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), e = new CommonTabData_1.CommonTabData(e, new CommonTabTitleData_1.CommonTabTitleData("RogueRes_TeamName"));
            return e.SetSmallIcon(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_TeamTitle")), e
        }, this.l6c = i => {
            const a = ModelManager_1.ModelManager.RogueBattleModel?.GetFormationDataByIndex(i);
            a && this.xLu.forEach((e, t) => {
                t >= a.Q6n.length ? e.UpdateRoleInfo(0, i) : e.UpdateRoleInfo(a.Q6n[t], i)
            }), this.Og()
        }, this.ULu = async e => {
            var i = this.Ivt.GetSelectedIndex(),
                t = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(i);
            if (t.Q6n !== e) {
                await ControllerHolder_1.ControllerHolder.RogueBattleController.ChangeFormationAllListRequest(i, e);
                var a = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(i);
                let t = 0;
                for (let e = 0; e < a.Q6n.length; e++) 0 !== a.Q6n[e] && (this.xLu[t].UpdateRoleInfo(a.Q6n[e], i), t++);
                for (let e = t; e < this.xLu.length; e++) this.xLu[e].UpdateRoleInfo(0, i);
                this.Og()
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.L1i],
            [6, this.BT1]
        ]
    }
    async OnBeforeStartAsync() {
        this.xLu = [new RogueBattleTeamEditSlot_1.RogueBattleTeamEditSlot(0), new RogueBattleTeamEditSlot_1.RogueBattleTeamEditSlot(1), new RogueBattleTeamEditSlot_1.RogueBattleTeamEditSlot(2)], this.xLu.forEach(e => {
            e.OnClickCallBack = this.zo1
        });
        var e = new CommonTabComponentData_1.CommonTabComponentData(() => new RogueBattleTeamEditTab_1.RogueBattleTeamEditTab, this.l6c, this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(5), e, () => {}), this.tM1 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9)), this.PLu = new RogueBattleLinkItem_1.RogueBattleLinkItem, this.PLu.OnClickCallBack = this.kT1, this.Ivu = new MapRoguePanelFetter_1.MapRoguePanelFetter, this.Ivu.CheckCanOpenMenu = this.pxu, await Promise.all([this.xLu[0].CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.xLu[1].CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.xLu[2].CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.PLu.CreateThenShowByActorAsync(this.GetItem(7).GetOwner()), this.Ivu.CreateThenShowByActorAsync(this.GetItem(10).GetOwner()), this.Ivt.RefreshTabItemByLengthAsync(MAX_FORMATION_NUM)]), this.Ivt.SetCloseBtnShowState(!1), this.Ivt.SelectToggleByIndex(0, !0)
    }
    OnBeforeDestroy() {
        this.tM1?.StopPlayingSequence(), this.tM1?.Clear(), this.tM1 = void 0
    }
    Og() {
        this.Z6u(), this.M3e(), this.sF1()
    }
    Z6u() {
        this.PLu?.RefreshLinkInfo(this.Ivt.GetSelectedIndex())
    }
    sF1() {
        var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam);
        e && (e = 0 !== (e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRoomPoolConfig(e.Data.Yr1.Vy_))?.EnvDesc.length || 0 !== e?.MonsterDesc.length, this.GetButton(6).RootUIComp.SetUIActive(e))
    }
    M3e() {
        let e = !0;
        for (const t of (ModelManager_1.ModelManager.RogueBattleModel?.GetFormationDataByIndex(this.Ivt.GetSelectedIndex())).Q6n)
            if (0 !== t) {
                e = !1;
                break
            } this.GetButton(3).SetSelfInteractive(!e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "FirstFetter" === e[0] ? this.Ivu?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
}
exports.RogueBattleTeamEditView = RogueBattleTeamEditView;
//# sourceMappingURL=RogueBattleTeamEditView.js.map