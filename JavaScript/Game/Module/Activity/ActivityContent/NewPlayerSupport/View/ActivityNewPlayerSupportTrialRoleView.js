"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportTrialRoleView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    RoleController_1 = require("../../../../RoleUi/RoleController"),
    RoleTagMediumIconItem_1 = require("../../../../RoleUi/RoleTag/RoleTagMediumIconItem"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityRoleDescribeComponent_1 = require("../../UniversalComponents/ActivityRoleDescribeComponent"),
    ActivityNewPlayerSupportDefine_1 = require("../ActivityNewPlayerSupportDefine"),
    NewPlayerSupportRoleCommonItem_1 = require("./NewPlayerSupportRoleCommonItem"),
    NewPlayerSupportRoleSpineItem_1 = require("./NewPlayerSupportRoleSpineItem"),
    NewPlayerSupportTrialRoleListComponent_1 = require("./NewPlayerSupportTrialRoleListComponent");
class ActivityNewPlayerSupportTrialRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.sOf = void 0, this.hNf = void 0, this.hOf = void 0, this
            .lOf = new Map, this._Of = void 0, this.uOf = void 0, this.jUa = void 0, this.yil = void 0, this
            .$pt = void 0, this.zgg = !1, this.C5t = void 0, this.Jgg = 3e4, this.LoadingSequencePlayer =
            void 0, this.lyt = () => {
                this.zgg || this.CloseMe()
            }, this.cOf = e => {
                e = this.yil.GetTrialRoleByGroupId(e);
                e && (this.hNf = e, this.lNf())
            }, this.Pjf = (e, i) => {
                var t = this.hNf.TrialRoleId;
                (ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [])
                .includes(t) ? this.Zgg() : this.eCg()
            }, this.Ajf = (e, i, t) => {
                var s = this.hNf.TrialRoleId;
                this.t5t(s !== e && s === i)
            }, this.gOf = () => {
                if (!this.zgg) {
                    var e = [];
                    for (const t of this.yil.GetTrialRoleList()) e.push(t.GetPreviewTrialRoleId());
                    var i = this.hNf?.GetPreviewTrialRoleId();
                    RoleController_1.RoleController.OpenRoleMainView(1, i, e, void 0)
                }
            }, this.COf = () => {
                var e;
                this.zgg || ModelManager_1.ModelManager.TrialRoleModel.CheckCanOperateTrialRole() && (this.hNf
                        ?.CanUpgrade() ?? !1) && (e = this.hNf?.TrialRoleId) && this.yil
                    .GetRequestTrialRoleLvUpFunc()
                    ?.(e)
            }, this.vOf = () => {
                var e;
                this.zgg || ModelManager_1.ModelManager.TrialRoleModel.CheckCanOperateTrialRole() && (e = this
                        .hNf?.TrialRoleId) && this.yil.GetRequestSetCurUseTrialRoleFunc()
                    ?.(e, this.L4g)
            }, this.L4g = e => {
                var i = this.hNf.TrialRoleId;
                (ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [])
                .includes(i) || ControllerHolder_1.ControllerHolder.ConfirmBoxController
                .CheckIsConfirmBoxOpen() || ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(426))
                        .FunctionMap.set(2, () => {
                            ControllerHolder_1.ControllerHolder.EditFormationController
                                .OpenEditFormationView()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
            }, this.yOf = () => {
                this.zgg || ControllerHolder_1.ControllerHolder.EditFormationController.OpenEditFormationView()
            }, this._ti = () => {
                this.zgg || ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.yil.HelpId)
            }, this.AIf = (e, i) => {
                "Sequence_Role_Switch" === i && this.g0o()
            }, this.tCg = (e, i) => {
                "Sequence_Change_Number" === i && (i = this.hNf.TrialRoleConfig, LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(7), "Text_PlayerLevelNum_Text", i.Level))
            }, this.iCg = () => !this.zgg
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIButtonComponent],
            [17, UE.UIText],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [16, this.gOf],
            [11, this.COf],
            [4, this.vOf],
            [5, this.yOf],
            [8, this._ti]
        ]
    }
    async OnBeforeStartAsync() {
        this.yil = this.OpenParam, await this.SOf(), this.MOf(), this.U4m(), this.sOf.RefreshDefaultSelected(
            this.yil.SelectedGroupId)
    }
    OnBeforeDestroy() {
        this.$pt = void 0, this.LoadingSequencePlayer = void 0, (this.GetItem(3)
                ?.GetOwner())
            ?.OnSequencePlayEvent.Unbind(), this.RootActor?.OnSequencePlayEvent.Unbind(), this.lOf.clear(), this
            .BCe()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCurTrialRoleGroupChanged, this.Pjf),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupTrialRoleChanged, this.Ajf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCurTrialRoleGroupChanged, this.Pjf),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupTrialRoleChanged, this.Ajf)
    }
    async SOf() {
        this.sOf = new NewPlayerSupportTrialRoleListComponent_1.NewPlayerSupportTrialRoleListComponent(this
            .yil), this.sOf.SetSelectRoleItemCallback(this.cOf), this.sOf.SetCanSelectRoleItemCallback(this
            .iCg), await this.sOf.CreateThenShowByActorAsync(this.GetItem(15)
                .GetOwner())
    }
    MOf() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .lyt), this.lqe.SetTitleLocalText(this.yil.CaptionText), this.lqe.SetTitleIcon(this.yil.CaptionIcon)
    }
    U4m() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.GetItem(3)
            .GetOwner()
            .OnSequencePlayEvent.Bind(this.AIf), this.RootActor.OnSequencePlayEvent.Bind(this.tCg), this
            .LoadingSequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(18))
    }
    async lNf() {
        await this.dOf(!0), this.t5t(), this.xjt()
    }
    async dOf(e = !1) {
        var i = this.hNf.TrialRoleConfig;
        StringUtils_1.StringUtils.IsBlank(i.SpinePrefabResource) ? await this.EOf() : await this.IOf(), e ? (
                this.$pt.StopPlayingSequence(!1, !0), this.$pt.PlayLevelSequenceByName("Role_Switch", !0)) :
            this.g0o()
    }
    g0o() {
        var e, i, t = this.hNf.TrialRoleConfig;
        for ([e, i] of this.lOf) i.SetUiActive(e === t.GroupId);
        this._Of?.Update(t)
    }
    t5t(e = !1) {
        this.GetItem(18)
            .SetUIActive(!1);
        var i = this.hNf.TrialRoleId,
            t = this.hNf.TrialRoleGroupId,
            s = this.hNf.RealRoleId,
            r = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialRoleConfigByRoleId(s)
            .RoleStand;
        const o = this.GetTexture(2);
        this.SetTextureByPath(r, o, void 0, () => {
            o.SetSizeFromTexture()
        });
        var r = this.TOf(s),
            s = (StringUtils_1.StringUtils.IsBlank(r) || this.GetTexture(1)
                ?.SetColor(UE.Color.FromHex(r)), this.bOf(), this.ROf(), this.hNf.CanUpgrade() ?? !1),
            r = this.hNf.IsUnlocked() ?? !1,
            i = this.yil.GetCurUseTrialRoleId() === i,
            i = (this.GetItem(10)
                .SetUIActive(!r), this.GetButton(11)
                .RootUIComp.SetUIActive(s), this.GetItem(12)
                .SetUIActive(s), this.GetItem(9)
                .SetUIActive(r && i), this.GetButton(5)
                .RootUIComp.SetUIActive(r && i), this.GetButton(4)
                .RootUIComp.SetUIActive(r && !i), r || (s = this.yil.GetTrialRoleGroupUnlockDesc(t), LguiUtil_1
                    .LguiUtil.SetLocalTextNew(this.GetText(17), s)), this.hNf.GetPreviewTrialRoleId()),
            r = ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(i),
            t = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Text_WorldLevelNum_Text", t), e ? this.$pt
            .PlayLevelSequenceByName("Saoguang") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                "Text_PlayerLevelNum_Text", r.Level)
    }
    async bOf() {
        var e = this.hNf?.TrialRoleId,
            e = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetRoleConfigByTrialRoleId(e),
            e = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(e),
            i = void 0 !== e && 0 < e.length;
        this.GetItem(14)
            ?.SetUIActive(i), i && (this.uOf || (this.uOf = new RoleTagMediumIconItem_1.RoleTagMediumIconItem,
                i = this.GetItem(14)
                .GetOwner(), await this.uOf.CreateThenShowByActorAsync(i)), this.uOf.Refresh(e[0], !1, 0))
    }
    async ROf() {
        this.jUa || (this.jUa = new ActivityRoleDescribeComponent_1.ActivityRoleDescribeComponent, e = this
            .GetItem(13)
            .GetOwner(), await this.jUa.CreateThenShowByActorAsync(e));
        var e = this.hNf?.RealRoleId;
        this.jUa.Update(e)
    }
    async IOf() {
        var e, i = this.hNf.TrialRoleConfig,
            t = i.GroupId;
        let s = this.lOf.get(t);
        s || (s = new NewPlayerSupportRoleSpineItem_1.NewPlayerSupportRoleSpineItem, i = i.SpinePrefabResource,
            e = this.GetItem(3), await s.CreateByResourceIdAsync(i, e), this.lOf.set(t, s)), this._Of = s
    }
    async EOf() {
        var e, i;
        this.hOf || (e = new NewPlayerSupportRoleCommonItem_1.NewPlayerSupportRoleCommonItem, i = this.GetItem(
                3), await e.CreateThenShowByResourceIdAsync("UiItem_BaseGachaPool", i), this.hOf = e), this
            ._Of = this.hOf
    }
    xjt() {
        this._Of?.PlaySwitchSeq()
    }
    TOf(e) {
        return ActivityNewPlayerSupportDefine_1.roleBgColor[e]
    }
    eCg() {
        this.t5t()
    }
    async Zgg() {
        this.zgg || (await this.rCg(), this.eCg())
    }
    E5t() {
        this.C5t || (this.GetItem(18)
            .SetUIActive(!0), UiLayer_1.UiLayer.SetShowMaskLayer("TrialRoleViewClosing", !0), this
            .LoadingSequencePlayer.PlaySequence("Progressing"), this.C5t = TimerSystem_1.GameplayTimerSystem
            .Delay(() => {
                this.GetItem(18)
                    .SetUIActive(!1), UiLayer_1.UiLayer.SetShowMaskLayer("TrialRoleViewClosing", !1)
            }, this.Jgg))
    }
    async rCg() {
        this.zgg = !0, this.E5t(), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise,
            this.BCe(), this.GetItem(18)
            .SetUIActive(!1), UiLayer_1.UiLayer.SetShowMaskLayer("TrialRoleViewClosing", !1), this.zgg = !1
    }
    BCe() {
        this.C5t && (TimerSystem_1.GameplayTimerSystem.Has(this.C5t) && TimerSystem_1.GameplayTimerSystem
            .Remove(this.C5t), this.C5t = void 0)
    }
}
exports.ActivityNewPlayerSupportTrialRoleView = ActivityNewPlayerSupportTrialRoleView;
//# sourceMappingURL=ActivityNewPlayerSupportTrialRoleView.js.map
