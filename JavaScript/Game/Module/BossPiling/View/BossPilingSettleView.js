"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingSettleView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    RewardExploreToggle_1 = require("../../ItemReward/View/RewardExploreToggle"),
    LoginDefine_1 = require("../../Login/Data/LoginDefine"),
    MultiTeamRoleSelectView_1 = require("../../RoleSelect/MultiTeamRoleSelectView"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    BossPilingDefine_1 = require("../BossPilingDefine"),
    SUCCESS_OUTLINE_COLOR = "C48B29FF",
    SUCCESS_TEXT_COLOR = "f2efd5",
    FAIL_OUTLINE_COLOR = "B33100FF",
    FAIL_TEXT_COLOR = "F08086FF";
class BossPilingSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ButtonMap = new Map, this.LevelPanel = void 0, this.IsSuccess = !1, this
            .LevelId = 0, this.CurTeam = [], this.CurTag = [], this.Z0i = void 0, this.nG_ = (e, i) => {
                var t = ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(e);
                for (const s of i)
                    if (0 !== s)
                        if (ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(s) === t && e !== s)
                        return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                                "BossRushSameFormation"), !1;
                return !0
            }, this.TXu = () => {
                this.IsSuccess ? ControllerHolder_1.ControllerHolder.InstanceDungeonController
                    .SingleInstReChallengeRequest() : UiManager_1.UiManager.OpenView("BossPilingMainView")
            }, this.bXu = () => {
                if (this.IsSuccess) UiManager_1.UiManager.OpenView("BossPilingMainView");
                else if (1 === this.Z0i.GetToggleState()) UiManager_1.UiManager.OpenView(
                    "MultiTeamRoleSelectView", this.RB_());
                else {
                    let e = 0;
                    for (const i of this.CurTeam) 0 !== i && e++;
                    0 === e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "Text_NoRole_Text") : ActivityControllerHolder_1.ActivityControllerHolder
                        .BossPilingController.RequestChallenge(this.LevelId, this.CurTeam, this.CurTag, !1)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [20, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.YsC(), await this.ZFe(), this.IsSuccess || await this.sfi()
    }
    OnBeforeShow() {
        this.mGe(), this.CurTeam = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController
            .CurTeamRole, this.CurTag = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController
            .CurTeamTag
    }
    async sfi() {
        var e = this.GetItem(6);
        this.Z0i = new RewardExploreToggle_1.RewardExploreToggle, await this.Z0i
            .CreateThenShowByResourceIdAsync("UiItem_SettlementToggle", e), this.Z0i.Refresh({
                DescriptionTextId: "BossPilingActivity_Dungeon12"
            })
    }
    async ZFe() {
        this.GetItem(5)
            ?.SetUIActive(!1);
        var e = this.i3e(0, this.TXu),
            i = this.i3e(1, this.bXu),
            e = (await Promise.all([e, i]), this.ButtonMap.get(0)),
            i = this.ButtonMap.get(1),
            t = this.IsSuccess ? "BossPilingActivity_Dungeon16" : "BossPilingActivity_Dungeon10",
            s = this.IsSuccess ? "BossPilingActivity_Dungeon18" : "BossPilingActivity_Dungeon11";
        e.SetBtnTextNew(t), this.IsSuccess && e.SetFloatText("BossPilingActivity_Dungeon17"), i.SetBtnTextNew(s)
    }
    async i3e(e, i) {
        var t = this.GetItem(5),
            s = this.GetItem(4),
            t = LguiUtil_1.LguiUtil.DuplicateActor(t.GetOwner(), s),
            s = new BossPilingSettleButton;
        this.ButtonMap.set(e, s), await s.InitializeAsync(t, i), s.SetActive(!0)
    }
    async YsC() {
        var e = this.OpenParam;
        this.IsSuccess = e.BkC, this.LevelId = e.V2g, e.BkC && (this.LevelPanel = new BossPilingSettlePanel(e),
            e = this.GetItem(20), await this.LevelPanel.CreateThenShowByResourceIdAsync(
                "UiItem_BossPilingResultContent", e))
    }
    mGe() {
        var e = this.GetText(1),
            i = e.GetOwner()
            .GetComponentByClass(UE.UIEffectOutline.StaticClass()),
            t = this.IsSuccess ? SUCCESS_OUTLINE_COLOR : FAIL_OUTLINE_COLOR,
            s = this.IsSuccess ? "BossPilingActivity_Dungeon13" : "BossPilingActivity_Dungeon09",
            o = this.IsSuccess ? "8C754D7F" : "6e363f",
            r = this.IsSuccess ? SUCCESS_TEXT_COLOR : FAIL_TEXT_COLOR,
            n = this.IsSuccess ? "Success" : "Fail";
        e.SetColor(UE.Color.FromHex(t)), e.ShowTextNew(s), e.outlineColor = UE.Color.FromHex(t), this
            .GetTexture(2)
            .SetColor(UE.Color.FromHex(o)), i.SetOutlineColor(UE.Color.FromHex(t)), e.SetColor(UE.Color.FromHex(
                r)), this.PlaySequence(n)
    }
    RB_() {
        var e, i = ModelManager_1.ModelManager.RoleModel.GetRoleList(),
            t = [],
            s = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.LevelId),
            s = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.InstIds[0])
            .FightFormationId,
            o = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(s);
        for (const h of i) 0 !== h.GetRoleId() && (e = MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(h,
            !1, o.RecommendFormation.includes(h.GetRoleId())), t.push(e));
        var s = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            r = [];
        for (const _ of ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(1 === s ? LoginDefine_1
                .ELoginSex.Boy : LoginDefine_1.ELoginSex.Girl)) r.push(_.Id);
        var n = [];
        for (const g of o.TrialRole) {
            var l = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(g);
            ModelManager_1.ModelManager.RoleModel.IsMainRole(l.ParentId) && !r.includes(l.ParentId) || (l =
                ModelManager_1.ModelManager.RoleModel.GetRoleDataById(l.Id)) && n.push(
                MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(l, !1, !1))
        }
        var i = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushNormalRole", t),
            s = new Array,
            a = (0 < n.length && (a = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushTrailRole",
                n), s.push(a)), s.push(i), MultiTeamRoleSelectView_1.MultiTeamRoleSelectData.Phrase(5, 3,
                this.CurTeam, void 0, e => {
                    let i = 0;
                    for (const t of e) 0 !== t && i++;
                    return 0 === i && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsByTextId("Text_NoRole_Text"), 0 < i
                }, (i, t) => {
                    let s = 0;
                    for (let e = 0; e < i.length; e++) {
                        var o = i[e];
                        this.CurTeam[e] = o, this.CurTag[e] = t[e], 0 !== o && s++
                    }
                    0 === s ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "Text_NoRole_Text") : ActivityControllerHolder_1.ActivityControllerHolder
                        .BossPilingController.RequestChallenge(this.LevelId, i, t, !1)
                }, void 0, s)),
            i = (a.IfCanSelectCheck = this.nG_, MultiTeamRoleSelectView_1.MultiTeamTagDataItem.Phrase(this
                .CurTag, "BossPiling"));
        return a.SetMultiTeamTagData(i), a
    }
}
exports.BossPilingSettleView = BossPilingSettleView;
class BossPilingSettleButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RFe = void 0, this.UFe = () => {
            this.RFe?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.UFe]
        ]
    }
    OnBeforeShow() {
        this.GetText(0)
            .SetText(""), this.GetText(2)
            .SetText("")
    }
    async InitializeAsync(e, i) {
        this.RFe = i, await this.CreateByActorAsync(e)
    }
    SetFloatText(e, ...i) {
        this.GetText(2)
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e, i)
    }
    SetBtnTextNew(e, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e, i)
    }
}
class BossPilingSettlePanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LevelInfo = e, this.Layout = void 0, this.Bqe = () => new BossPilingSettleScoreTabItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.Bqe)
    }
    OnBeforeShow() {
        var e = this.LevelInfo.V2g,
            i = (this.GetItem(2)
                ?.SetUIActive(this.LevelInfo.Arp), this.GetText(0)
                ?.ShowTextNew("BossPilingActivity_Dungeon14"), this.GetText(1)
                ?.SetText("" + this.LevelInfo.PkC), []),
            t = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(e);
        for (let e = 0; e < t.Achievement.length; e++) {
            var s = t.Achievement[e],
                s = {
                    BossHp: s,
                    Quality: e + 1,
                    IsAchieve: this.LevelInfo.PkC >= s
                };
            i.push(s)
        }
        this.Layout.RefreshByData(i, void 0, !0)
    }
}
class BossPilingSettleScoreTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    Refresh(e, i, t) {
        this.GetItem(2)
            ?.SetUIActive(e.IsAchieve);
        var s = BossPilingDefine_1.BossPilingScoreTexMap.get(e.Quality),
            s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s),
            s = (this.SetSpriteByPath(s, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(1), "BossPilingActivity_DungeonDetail04", e.BossHp), this.GetText(1)
                .changeColor);
        this.GetText(1)
            .SetChangeColor(e.IsAchieve, s)
    }
}
//# sourceMappingURL=BossPilingSettleView.js.map
