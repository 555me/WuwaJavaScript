"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MultiTeamRoleSelectView = exports.MultiTeamRoleSelectData = exports.MultiTeamTagDataItem = exports.MultiTeamRoleData = exports.MultiTeamRoleGridData = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiViewBase_1 = require("../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
UiModel_1 = require("../../Ui/UiModel");
ButtonItem_1 = require("../Common/Button/ButtonItem");
FilterSortEntrance_1 = require("../Common/FilterSort/FilterSortEntrance");
LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
RoleDefine_1 = require("../RoleUi/RoleDefine");
RoleTagMediumIconItem_1 = require("../RoleUi/RoleTag/RoleTagMediumIconItem");
GenericLayout_1 = require("../Util/Layout/GenericLayout");
LguiUtil_1 = require("../Util/LguiUtil");
MultiTeamRoleGrid_1 = require("./MultiTeamRoleGrid");
TeamRoleSelectSkillBranchItem_1 = require("./TeamRoleSelectSkillBranchItem");
TeamRoleSkillItem_1 = require("./TeamRoleSkillItem");
class MultiTeamRoleGridData
{
    constructor()
    {
        this.BB_ = void 0;
        this.kB_ = !1;
        this.qB_ = !1;
        this.Rjt = !1;
        this.WQ1 = !1
    }
    GetRole()
    {
        return this.BB_
    }
    GetIsRecommend()
    {
        return this.kB_
    }
    GetIsHighlight()
    {
        return this.qB_
    }
    GetIsLock()
    {
        return this.Rjt
    }
    GetIsUnRecommend()
    {
        return this.WQ1
    }
    static Phrase(t, e, i; s = !1; r = !1)
    {
        var h = new MultiTeamRoleGridData;
        return h.BB_ = t;
        h.kB_ = e;
        h.qB_ = i;
        h.Rjt = s;
        h.WQ1 = r, h
    }
}
exports.MultiTeamRoleGridData = MultiTeamRoleGridData;
class MultiTeamRoleData
{
    constructor()
    {
        this.O_l = "";
        this.OB_ = [];
        this.GB_ = [];
        this.FB_ = []
    }
    GetTitle()
    {
        return this.O_l
    }
    GetSourceRoleList()
    {
        var t = [];
        for (const i of this.OB_)
        {
            var e = i.GetRole();
            e && t.push(e)
        }
        return t
    }
    SetSortedRoleList(t)
    {
        if (t)
        {
            this.FB_ = t;
            this.GB_ = [];
            for (const i of this.OB_)
            {
                var e = i.GetRole();
                e && this.FB_.includes(e) && this.GB_.push(i)
            }
            this.GB_.sort((t, e) => this.FB_.indexOf(t.GetRole()) - this.FB_.indexOf(e.GetRole()))
        }
        else
        {
            this.GB_ = [];
            for (const s of this.OB_) s.GetRole() && this.GB_.push(s)
        }
    }
    GetShowMultiTeamRoleGridDataList()
    {
        return this.GB_
    }
    static Phrase(t, e)
    {
        var i = new MultiTeamRoleData;
        return i.O_l = t;
        i.OB_ = e;
        i.SetSortedRoleList(void 0), i
    }
}
exports.MultiTeamRoleData = MultiTeamRoleData;
class MultiTeamTagDataItem
{
    constructor()
    {
        this.InitSelectedTagList = [];
        this.GamePlayType = "BossPiling"
    }
    static Phrase(t, e)
    {
        var i = new MultiTeamTagDataItem;
        return i.InitSelectedTagList = t;
        i.GamePlayType = e, i
    }
}
exports.MultiTeamTagDataItem = MultiTeamTagDataItem;
class MultiTeamRoleSelectData
{
    constructor()
    {
        this.UseWay = void 0;
        this.BackCallBack = void 0;
        this.CanConfirmFunc = void 0;
        this.ConfirmCallBack = void 0;
        this.IsNeedRevive = void 0;
        this.IfCanSelectCheck = void 0;
        this.TeamLength = 0;
        this.InitSelectRoleList = [];
        this.NB_ = [];
        this.UnRecommendRole = [];
        this.MultiTeamTagData = void 0;
        this.NeedShowTag = !1;
        this.Tips = "";
        this.ConfirmBtnText = "";
        this.RoleViewSource = 0
    }
    GetSourceRoleList()
    {
        var t = [];
        for (const e of this.NB_) t.push(...e.GetSourceRoleList());
        return t
    }
    GetMultiTeamRoleDataList()
    {
        return this.NB_
    }
    static Phrase(t, e, i, s, r, h, o, a; n = []; l = ""; _ = "")
    {
        var u = new MultiTeamRoleSelectData;
        return u.UseWay = t;
        u.TeamLength = e, u.InitSelectRoleList.push(...i);
        u.BackCallBack = s;
        u.CanConfirmFunc = r;
        u.ConfirmCallBack = h;
        u.IsNeedRevive = o, u.NB_.push(...a);
        u.UnRecommendRole = n;
        u.Tips = l;
        u.ConfirmBtnText = _, u
    }
    SetMultiTeamTagData(t)
    {
        this.MultiTeamTagData = t;
        this.NeedShowTag = !0
    }
}
exports.MultiTeamRoleSelectData = MultiTeamRoleSelectData;
class MultiTeamRoleSelectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.CurrentSelectRoleId = 0;
        this.OO_ = 0;
        this.VB_ = [];
        this.J4p = new Map;
        this.Pe = void 0;
        this.CaptionItem = void 0;
        this.Klo = void 0;
        this.jlo = void 0;
        this.tFe = void 0;
        this.adi = void 0;
        this.oBC = void 0;
        this.Wlo = void 0;
        this.Dcl = 0;
        this.SPe = void 0;
        this.jB_ = [];
        this.s6_ = !1;
        this.m8t = void 0;
        this.HB_ = () =>
        {
            return new MultiTeamRoleGrid_1.MultiTeamRoleGrid
        };
        this.t1o = () =>
        {
            var t = new TeamRoleSkillItem_1.TeamRoleSkillItem;
            return t.BindOnSkillStateChange(this.i1o), t
        };
        this.Acl = t =>
        {
            1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc = t : ModelManager_1.ModelManager.RoleModel.IsShowSkillResume = t;
            t = this.jlo.GetSelectedGridIndex();
            !this.Wlo || t < 0 || this.Wlo.length < t || this.Jlo(this.Wlo[t])
        };
        this.lZ1 = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(320);
            t.FunctionMap.set(0, () =>
            {
                ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(t)
        };
        this.qAt = t =>
        {
            var e = this.Pe?.CanConfirmFunc;
            if (!e || e(this.VB_))
            {
                var i = [];
                for (const r of this.VB_)
                {
                    var s = this.J4p.get(r);
                    s ? i.push(s) : ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(r) ? i.push(ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(r)) : i.push(0)
                }
                this.Pe?.ConfirmCallBack?.(this.VB_, i);
                this.CloseMe()
            }
        };
        this.BackClick = () =>
        {
            this.Pe?.BackCallBack?.();
            this.CloseMe()
        };
        this.i1o = (t, e) =>
        {
            1 === t && this.Wlo && (t = this.Wlo.indexOf(e); this.jlo.SelectGridProxy(t); this.Jlo(e))
        };
        this.$lo = () =>
        {
            var t = this.OO_;
            e = t >= RoleDefine_1.ROBOT_DATA_MIN_ID ? [t] : ModelManager_1.ModelManager.RoleModel.GetRoleIdList();
            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(
            {
                AgentType: 0,
                SelectRoleId: t,
                RoleIdList: e,
                TeamPositionType: 1,
                Source: this.Pe.RoleViewSource,
                FinishCallback: t =>
                {
                    t && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd; this.Ylo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.S$p))
                }
            })
        };
        this.$Ge = t =>
        {
            "RoleRootView" === t && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRoleChangeEnd; this.Ylo) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd; this.Ylo), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.S$p) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.S$p); this.Z4p(this.OO_); this.KB_())
        };
        this.Ylo = () =>
        {
            this.CloseMe()
        };
        this.S$p = t =>
        {
            this.J4p.has(t) && this.J4p.set(t, ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(t))
        };
        this.Hlo = (t, e, i) =>
        {
            var s = this.Pe.GetMultiTeamRoleDataList();
            this.jB_ = t;
            for (const r of s) r.SetSortedRoleList(this.jB_);
            this.$B_();
            this.WB_();
            this.QB_();
            this.KB_()
        };
        this.XB_ = t =>
        {
            var e = t.Data.GetRole().GetDataId();
            t = this.VB_.indexOf(e);
            if (this.OO_ = e; this.VB_.includes(e)) this.VB_[t] = 0;
            this.CurrentSelectRoleId = 0 < t ? this.VB_[t - 1] : 0;
            else
            {
                for (let t = 0; t < this.VB_.length; t++)
                    if (0 === this.VB_[t])
                    {
                        this.VB_[t] = e;
                        break
                    } this.CurrentSelectRoleId = e
            }
            this.QB_();
            this.KB_()
        };
        this.YB_ = (t, e, i) =>
        {
            var t = t.GetRole().GetDataId();
            s = this.Pe?.IfCanSelectCheck;
            return !(s && !s(t; this.VB_) || !this.VB_.includes(t) && this.VB_.filter(t => 0 !== t).length >= this.Pe.TeamLength && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BossRushMaxLength"), 1))
        };
        this.tBC = t =>
        {
            t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.OO_, t);
            this.J4p.set(this.OO_, t);
            this.KB_(), ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit ? ControllerHolder_1.ControllerHolder.RoleController.ModifyRoleSkillBranchInCurrentGamePlay(this.OO_, t) : ControllerHolder_1.ControllerHolder.RoleController.RequestRoleSkillBranchModify(this.OO_, t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIMultiTemplateLayout], [6, UE.UIItem], [7, UE.UIHorizontalLayout], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIButtonComponent], [16, UE.UIText], [17, UE.UIItem], [18, UE.UIExtendToggle], [19, UE.UIText], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIButtonComponent], [25, UE.UIText], [26, UE.UIItem], [27, UE.UIItem], [28, UE.UIItem]];
        this.BtnBindInfo = [[15;
this.$lo], [18;
this.Acl], [24;
this.lZ1]]
    }
    async OnBeforeStartAsync()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.Pe = this.OpenParam;
        var t = [];
        for (const i of this.Pe.GetSourceRoleList()) i.GetDataId() > RoleDefine_1.ROBOT_DATA_MIN_ID && t.push(i.GetDataId());
        var e = [];
        e = (0 < t.length && e.push(ControllerHolder_1.ControllerHolder.RoleController.RobotRolePropRequest(t)); this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.HB_); this.oBC = new TeamRoleSelectSkillBranchItem_1.TeamRoleSelectSkillBranchItem; this.oBC.SwitchBranchHandler = this.tBC, e.push(this.oBC.CreateThenShowByActorAsync(this.GetItem(28).GetOwner())); this.m8t = new ButtonItem_1.ButtonItem; this.m8t.SetFunction(this.qAt), e.push(this.m8t.CreateThenShowByActorAsync(this.GetItem(14).GetOwner())), await Promise.all(e); this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)); this.CaptionItem.SetCloseCallBack(() =>
        {
            this.BackClick()
        }), RoleDefine_1.roleViewSourceHideHomeInInstance[this.Pe.RoleViewSource]);
        e = (this.CaptionItem.SetHomeBtnShowState(!e || !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()); this.Klo = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(5), () => new RoleTagMediumIconItem_1.RoleTagMediumIconItem); this.jlo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.t1o); this.GetItem(13));
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(e; this.Hlo);
        this.xcl();
        this.Pe.NeedShowTag && ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit(this.Pe.MultiTeamTagData.GamePlayType);
        for (let t = 0; t < this.Pe.TeamLength; t++) this.VB_.push(0);
        this.Pe.InitSelectRoleList.length > t && (this.VB_[t] = this.Pe.InitSelectRoleList[t]; this.Pe.NeedShowTag) && 0 !== this.Pe.MultiTeamTagData.InitSelectedTagList[t] && this.J4p.set(this.Pe.InitSelectRoleList[t]; this.Pe.MultiTeamTagData.InitSelectedTagList[t]);
        e = UiModel_1.UiModel.NormalStack.Peek();
        e && e.AddChild(this)
    }
    OnStart()
    {
        this.Pe?.Tips && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25); this.Pe?.Tips);
        this.Pe?.ConfirmBtnText && this.m8t.SetLocalTextNew(this.Pe.ConfirmBtnText)
    }
    xcl()
    {
        var t;
        this.Dcl = ModelManager_1.ModelManager.RoleModel.GetRoleSkillDescType();
        1 === this.Dcl ? (t = ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? 1 : 0; this.GetExtendToggle(18).SetToggleState(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19), "MultiplayerSkillDescription_text")) : (t = ModelManager_1.ModelManager.RoleModel.IsShowSkillResume ? 1 : 0; this.GetExtendToggle(18).SetToggleState(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19), "SkillBriefDescription_text"))
    }
    KB_()
    {
        var t;
        e = this.Pe.GetMultiTeamRoleDataList();
        i = new Array;
        for (const s of e) 0 !== s.GetShowMultiTeamRoleGridDataList().length && ((t = new MultiTeamRoleGrid_1.MultiTeamRoleGridContentData).Data = s; t.CurrentSelectedRoleList = this.VB_; t.CurrentSelectTagMap = this.J4p; t.OnToggleCallBack = this.XB_; t.CanExecuteChangeCallBack = this.YB_; t.ShowGridAnimation = this.s6_, i.push(t));
        this.tFe?.RefreshByData(i);
        this.s6_ = !1
    }
    OnBeforeShow()
    {
        this.s6_ = !0;
        this.adi?.UpdateData(this.Pe.UseWay; this.Pe.GetSourceRoleList())
    }
    QB_()
    {
        let t = 0;
        0 !== this.jB_.length && (t = this.OO_);
        this.Zlo(t);
        this.U5t(t);
        this.zB_(t);
        this.JB_(t);
        this.ZB_(t);
        this.ek_(t);
        this.jFi(t);
        this.Z4p(t)
    }
    zB_(t)
    {
        t = 0 !== t;
        this.GetItem(3).SetUIActive(t)
    }
    ZB_(t)
    {
        t = 0 !== t;
        this.GetButton(15).RootUIComp.SetUIActive(t)
    }
    JB_(t)
    {
        t = 0 !== t;
        this.GetItem(9).SetUIActive(t)
    }
    $B_()
    {
        var t = 0 === this.jB_.length;
        this.GetItem(17).SetUIActive(t)
    }
    WB_()
    {
        var t = 0 < this.jB_.length;
        this.GetItem(20).SetUIActive(t)
    }
    ek_(t)
    {
        t = 0 < this.jB_.length && 0 === t;
        this.GetItem(21).SetUIActive(t)
    }
    jFi(t)
    {
        t = 0 !== t;
        this.GetItem(22).SetUIActive(t)
    }
    U5t(t)
    {
        "Switch" === this.SPe?.GetCurrentSequence() ? this.SPe.ReplaySequenceByKey("Switch") : this.SPe?.PlayLevelSequenceByName("Switch");
        this.tje(t);
        this.tk_(t);
        this.ik_(t);
        this.QQ1(t)
    }
    tje(t)
    {
        0 !== t && (t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4); t.GetName()))
    }
    tk_(t)
    {
        if (0 !== t)
        {
            var i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
            if (i)
            {
                i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(i.SkillId);
                if (i)
                {
                    let e = void 0;
                    t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
                    if (t)
                    {
                        const h = t.GetSkillData();
                        if (h && h.HasAnySkillUpgrade())
                        {
                            e = Array.from(i);
                            for (let t = 0; t < e.length; t++)
                            {
                                var s = e[t].Id;
                                s = h.GetSkillIdAfterUpgrade(s);
                                0 < s && (e[t] = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(s))
                            }
                        }
                    }
                    e = e || i;
                    const h = new Array;
                    for (const o of CommonParamById_1.configCommonParamById.GetIntArrayConfig("DisplaySkillTypes"))
                        for (const a of e)
                            if (a.SkillType === o)
                            {
                                var r = new TeamRoleSkillItem_1.TeamRoleSkillData;
                                r.SkillIcon = a.Icon;
                                r.SkillType = o;
                                r.SkillName = a.SkillName;
                                r.SkillTagList = a.SkillTagList;
                                r.SkillDesc = a.SkillDescribe;
                                r.SkillDescNum = a.SkillDetailNum;
                                r.MultiSkillDesc = a.MultiSkillDescribe;
                                r.MultiSkillDescNum = a.MultiSkillDetailNum;
                                r.SkillResume = a.SkillResume;
                                r.SkillResumeNum = a.SkillResumeNum, h.push(r);
                                break
                            } h.length <= 0 || (this.Wlo = h; this.jlo.DeselectCurrentGridProxy(); this.jlo.RefreshByData(h, () =>
                    {
                        this.jlo.SelectGridProxy(0);
                        this.i1o(1, h[0])
                    }))
                }
            }
        }
    }
    ik_(t)
    {
        var e;
        0 !== t && (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t)) && (t = void 0 !== (e = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(t)) && 0 < e.length; this.GetMultiTemplateLayout(5).RootUIComp.SetUIActive(t), t) && this.Klo?.RefreshByData(e)
    }
    QQ1(t)
    {
        0 !== t && this.GetItem(23).SetUIActive(this.Pe?.UnRecommendRole.includes(t) ?? !1)
    }
    Z4p(e)
    {
        if (0 !== e)
            if (this.Pe?.NeedShowTag)
                if (ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(e))
                {
                    this.GetItem(27).SetUIActive(!0);
                    let t = -1;
                    t = this.J4p.has(e) ? this.J4p.get(e) : ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(e);
                    this.oBC?.SetActiveBranchIndex(ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(e, t));
                    this.oBC?.RefreshIcon(t =>
                    {
                        t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(e, t);
                        t = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(t);
                        return t ? t.Icon : ""
                    })
                }
        else this.GetItem(27).SetUIActive(!1);
        else this.GetItem(27).SetUIActive(!1)
    }
    Zlo(t)
    {
        var e = this.GetText(16);
        !ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() && this.Pe?.IsNeedRevive?.(t) ? (e.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(e, "EditBattleTeamNeedRevive")) : e.SetUIActive(!1)
    }
    Jlo(t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t.SkillName);
        var e = this.GetText(12);
        1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc && t.MultiSkillDesc !== StringUtils_1.EMPTY_STRING ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.MultiSkillDesc, ...t.MultiSkillDescNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.SkillDesc, ...t.SkillDescNum) : ModelManager_1.ModelManager.RoleModel.IsShowSkillResume && t.SkillResume !== StringUtils_1.EMPTY_STRING ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.SkillResume, ...t.SkillResumeNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.SkillDesc, ...t.SkillDescNum), StringUtils_1.StringUtils.IsEmpty(t.SkillTypeText) ? (e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTypeNameLocalText(t.SkillType)) && this.GetText(11).SetText(e) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.SkillTypeText)
    }
}
exports.MultiTeamRoleSelectView = MultiTeamRoleSelectView;
//# sourceMappingURL=MultiTeamRoleSelectView.js.map
