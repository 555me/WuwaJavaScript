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
        super(...arguments), this.ButtonMap = new Map, this.LevelPanel = void 0, this.IsSuccess = !1, this.LevelId = 0, this.CurTeam = [], this.CurTag = [], this.Z0i = void 0, this.nG_ = (i, e) => {
            var t = ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(i);
            for (const s of e)
                if (0 !== s)
                    if (ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(s) === t && i !== s) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BossRushSameFormation"), !1;
            return !0
        }, this.TXu = () => {
            this.IsSuccess ? ControllerHolder_1.ControllerHolder.InstanceDungeonController.SingleInstReChallengeRequest() : UiManager_1.UiManager.OpenView("BossPilingMainView")
        }, this.bXu = () => {
            this.IsSuccess ? UiManager_1.UiManager.OpenView("BossPilingMainView") : 1 === this.Z0i.GetToggleState() ? UiManager_1.UiManager.OpenView("MultiTeamRoleSelectView", this.RB_()) : ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.RequestChallenge(this.LevelId, this.CurTeam, this.CurTag, !1)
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
        this.mGe(), this.CurTeam = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CurTeamRole, this.CurTag = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CurTeamTag
    }
    async sfi() {
        var i = this.GetItem(6);
        this.Z0i = new RewardExploreToggle_1.RewardExploreToggle, await this.Z0i.CreateThenShowByResourceIdAsync("UiItem_SettlementToggle", i), this.Z0i.Refresh({
            DescriptionTextId: "BossPilingActivity_Dungeon12"
        })
    }
    async ZFe() {
        this.GetItem(5)?.SetUIActive(!1);
        var i = this.i3e(0, this.TXu),
            e = this.i3e(1, this.bXu),
            i = (await Promise.all([i, e]), this.ButtonMap.get(0)),
            e = this.ButtonMap.get(1),
            t = this.IsSuccess ? "BossPilingActivity_Dungeon16" : "BossPilingActivity_Dungeon10",
            s = this.IsSuccess ? "BossPilingActivity_Dungeon18" : "BossPilingActivity_Dungeon11";
        i.SetBtnTextNew(t), this.IsSuccess && i.SetFloatText("BossPilingActivity_Dungeon17"), e.SetBtnTextNew(s)
    }
    async i3e(i, e) {
        var t = this.GetItem(5),
            s = this.GetItem(4),
            t = LguiUtil_1.LguiUtil.DuplicateActor(t.GetOwner(), s),
            s = new BossPilingSettleButton;
        this.ButtonMap.set(i, s), await s.InitializeAsync(t, e), s.SetActive(!0)
    }
    async YsC() {
        var i = this.OpenParam;
        this.IsSuccess = i.BkC, this.LevelId = i.V2g, i.BkC && (this.LevelPanel = new BossPilingSettlePanel(i), i = this.GetItem(20), await this.LevelPanel.CreateThenShowByResourceIdAsync("UiItem_BossPilingResultContent", i))
    }
    mGe() {
        var i = this.GetText(1),
            e = i.GetOwner().GetComponentByClass(UE.UIEffectOutline.StaticClass()),
            t = this.IsSuccess ? SUCCESS_OUTLINE_COLOR : FAIL_OUTLINE_COLOR,
            s = this.IsSuccess ? "BossPilingActivity_Dungeon13" : "BossPilingActivity_Dungeon09",
            o = this.IsSuccess ? "8C754D7F" : "6e363f",
            n = this.IsSuccess ? SUCCESS_TEXT_COLOR : FAIL_TEXT_COLOR,
            r = this.IsSuccess ? "Success" : "Fail";
        i.SetColor(UE.Color.FromHex(t)), i.ShowTextNew(s), i.outlineColor = UE.Color.FromHex(t), this.GetTexture(2).SetColor(UE.Color.FromHex(o)), e.SetOutlineColor(UE.Color.FromHex(t)), i.SetColor(UE.Color.FromHex(n)), this.PlaySequence(r)
    }
    RB_() {
        var i, e = ModelManager_1.ModelManager.RoleModel.GetRoleList(),
            t = [],
            s = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.LevelId),
            s = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.InstIds[0]).FightFormationId,
            o = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(s);
        for (const h of e) 0 !== h.GetRoleId() && (i = MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(h, !1, o.RecommendFormation.includes(h.GetRoleId())), t.push(i));
        var s = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            n = [];
        for (const _ of ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(1 === s ? LoginDefine_1.ELoginSex.Boy : LoginDefine_1.ELoginSex.Girl)) n.push(_.Id);
        var r = [];
        for (const g of o.TrialRole) {
            var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(g);
            ModelManager_1.ModelManager.RoleModel.IsMainRole(a.ParentId) && !n.includes(a.ParentId) || (a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(a.Id)) && r.push(MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(a, !1, !1))
        }
        var e = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushNormalRole", t),
            s = new Array,
            l = (0 < r.length && (l = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushTrailRole", r), s.push(l)), s.push(e), MultiTeamRoleSelectView_1.MultiTeamRoleSelectData.Phrase(5, 3, this.CurTeam, void 0, void 0, (e, t) => {
                for (let i = 0; i < e.length; i++) {
                    var s = e[i];
                    this.CurTeam[i] = s, this.CurTag[i] = t[i]
                }
                ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.RequestChallenge(this.LevelId, e, t, !1)
            }, void 0, s)),
            e = (l.IfCanSelectCheck = this.nG_, MultiTeamRoleSelectView_1.MultiTeamTagDataItem.Phrase(this.CurTag, "BossPiling"));
        return l.SetMultiTeamTagData(e), l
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
        this.GetText(0).SetText(""), this.GetText(2).SetText("")
    }
    async InitializeAsync(i, e) {
        this.RFe = e, await this.CreateByActorAsync(i)
    }
    SetFloatText(i, ...e) {
        this.GetText(2).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i, e)
    }
    SetBtnTextNew(i, ...e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i, e)
    }
}
class BossPilingSettlePanel extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.LevelInfo = i, this.Layout = void 0, this.Bqe = () => new BossPilingSettleScoreTabItem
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
        var i = this.LevelInfo.V2g,
            e = (this.GetItem(2)?.SetUIActive(this.LevelInfo.Arp), this.GetText(0)?.ShowTextNew("BossPilingActivity_Dungeon14"), this.GetText(1)?.SetText("" + this.LevelInfo.PkC), []),
            t = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(i);
        for (let i = 0; i < t.Achievement.length; i++) {
            var s = t.Achievement[i],
                s = {
                    BossHp: s,
                    Quality: i + 1,
                    IsAchieve: this.LevelInfo.PkC >= s
                };
            e.push(s)
        }
        this.Layout.RefreshByData(e, void 0, !0)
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
    Refresh(i, e, t) {
        this.GetItem(2)?.SetUIActive(i.IsAchieve);
        var s = BossPilingDefine_1.BossPilingScoreTexMap.get(i.Quality),
            s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s),
            s = (this.SetSpriteByPath(s, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "BossPilingActivity_DungeonDetail04", i.BossHp), this.GetText(1).changeColor);
        this.GetText(1).SetChangeColor(i.IsAchieve, s)
    }
}
//# sourceMappingURL=BossPilingSettleView.js.map