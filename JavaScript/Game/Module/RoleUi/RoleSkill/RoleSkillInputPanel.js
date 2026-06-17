"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillInputPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    FormationDataController_1 = require("../../Abilities/FormationDataController"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoleSkillInputDescItem_1 = require("./RoleSkillInputDescItem"),
    RoleSkillTrickDescItem_1 = require("./RoleSkillTrickDescItem"),
    RoleSkillTrickInputItem_1 = require("./RoleSkillTrickInputItem"),
    RoleSkillTrickSmallTitleItem_1 = require("./RoleSkillTrickSmallTitleItem"),
    RoleSkillTrickTextureItem_1 = require("./RoleSkillTrickTextureItem"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
class RoleSkillInputPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.tIm = 0, this.iUd = void 0, this.iIm = !1, this.iV1 = () =>
            new RoleSkillInputDescItem_1.RoleSkillInputDescItem, this.Lmo = () => {
                if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("RoleGuideNotice01");
                else if (FormationDataController_1.FormationDataController.GlobalIsInFight) ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("RoleGuideNotice06");
                else if (ModelManager_1.ModelManager.GameModeModel.IsMulti) ControllerHolder_1.ControllerHolder
                    .GenericPromptController.ShowPromptByCode("RoleGuideNotice05");
                else {
                    var e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.dFe),
                        i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(e.Name);
                    const t = e.RoleGuide;
                    0 === t ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                        "RoleGuideNotice02", i) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(94))
                        .SetTextArgs(i), e.FunctionMap.set(2, () => {
                            var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)
                                .FightFormationId,
                                e = ConfigManager_1.ConfigManager.EditBattleTeamConfig
                                .GetFightFormationConfig(e)
                                ?.AutoRole;
                            if (0 < (e?.length ?? 0)) {
                                var i = new Array;
                                for (const r of e) i.push(ConfigManager_1.ConfigManager.RoleConfig
                                    .GetTrialRoleIdConfigByGroupId(r));
                                e = {
                                    Q6n: this.dFe
                                };
                                ModelManager_1.ModelManager.InstanceDungeonModel
                                    .InstanceEnterContentText.Hah = e, InstanceDungeonController_1
                                    .InstanceDungeonController.PrewarTeamFightRequest(t, i, 0, 0)
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("Role", 43, "未配置出战人物")
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [10, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [12, UE.UIItem],
            [11, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.Lmo]
        ]
    }
    OnStart() {
        this.iUd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.iV1), this.tIm = this
            .GetItem(13)
            .Height
    }
    Refresh(e, i, r = !1) {
        var t = new UiAsyncTask_1.UiAsyncTask("Refresh", async () => {
            await this.RefreshUiAsync(e, i, r)
        });
        this.RunAsyncTask(t)
    }
    async RefreshUiAsync(e, i, r = !1) {
        if (!this.iIm) {
            this.dFe = e;
            var t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillInputConfigById(e);
            if (t) {
                e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillFightTrickList(e);
                if (e) {
                    var o = this.GetVerticalLayout(2)
                        .GetRootComponent(),
                        l = new Array;
                    const m = new Array;
                    var n = new Map,
                        a = new Map,
                        s = new Map,
                        u = new Map;
                    for (const C of e) {
                        var _ = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(3), o),
                            c = new RoleSkillTrickSmallTitleItem_1.RoleSkillTrickSmallTitleItem,
                            _ = (l.push(c.CreateThenShowByActorAsync(_.GetOwner())), n.set(c, C.SkillTitle), C
                                .SkillDesc),
                            h = 1 === C.Type;
                        h && LguiUtil_1.LguiUtil.CopyItem(this.GetItem(7), o)
                            .SetUIActive(!0);
                        let e = 1;
                        for (const M of _) {
                            var g, f, k = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillInputConfigById(
                                M);
                            for (const R of k.ImageArray) {
                                var U = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(4), o),
                                    I = new RoleSkillTrickTextureItem_1.RoleSkillTrickTextureItem;
                                l.push(I.CreateThenShowByActorAsync(U.GetOwner())), a.set(I, R)
                            }
                            0 < k.InputArray.length && 0 < k.SkillArray.length && h ? (f = LguiUtil_1.LguiUtil
                                    .CopyItem(this.GetItem(6), o), g = new RoleSkillTrickInputItem_1
                                    .RoleSkillTrickInputItem, l.push(g.CreateThenShowByActorAsync(f
                                .GetOwner())), f = {
                                        InputId: k.Id,
                                        InputIndex: e
                                    }, s.set(g, [f])) : (g = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(5), o),
                                    f = new RoleSkillTrickDescItem_1.RoleSkillTrickDescItem, l.push(f
                                        .CreateThenShowByActorAsync(g.GetOwner())), u.set(f, [k.Description])),
                                e++
                        }
                    }
                    await Promise.all(l), this.GetItem(0)
                        .SetUIActive(0 < t.SkillDescList.length), m.push(this.iUd.RefreshByDataAsync(t
                            .SkillDescList)), n.forEach((e, i) => {
                            i.SetText(e)
                        }), a.forEach((e, i) => {
                            m.push(i.SetTexture(e))
                        }), s.forEach((e, i) => {
                            m.push(i.RefreshAsync(e))
                        }), u.forEach((e, i) => {
                            m.push(i.RefreshAsync(e))
                        }), await Promise.all(m), r ? (e = ModelManager_1.ModelManager.FunctionModel.IsShow(
                                10043), t = ModelManager_1.ModelManager.FunctionModel.IsOpen(10043), this
                            .GetItem(8)
                            .SetUIActive(!i && e && t)) : this.GetItem(8)
                        .SetUIActive(!1), this.iIm = !0
                }
            }
        }
    }
    SetFeatureActive(e) {
        this.GetItem(0)
            .SetUIActive(e), this.GetItem(10)
            .SetUIActive(e)
    }
    SetTrickActive(e) {
        this.GetItem(12)
            .SetUIActive(e), this.GetVerticalLayout(2)
            .RootUIComp.SetUIActive(e)
    }
    SetEmptyActive(e) {
        e && this.iUd.BindLateUpdate(() => {
                var e = this.GetRootItem()
                    .Height - this.GetItem(0)
                    .Height - this.GetVerticalLayout(1)
                    .RootUIComp.Height;
                e < this.tIm ? this.GetItem(13)
                    .SetUIActive(!1) : (this.GetItem(13)
                        .SetHeight(e), this.iUd.UnBindLateUpdate())
            }), this.GetItem(13)
            .SetUIActive(e)
    }
}
exports.RoleSkillInputPanel = RoleSkillInputPanel;
//# sourceMappingURL=RoleSkillInputPanel.js.map
