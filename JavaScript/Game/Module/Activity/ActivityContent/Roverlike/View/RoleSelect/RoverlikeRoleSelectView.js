"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleSelectView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeDefine_1 = require("../../RoverlikeDefine");
RoverlikeRoleSelectAssistRoleItem_1 = require("./Item/RoverlikeRoleSelectAssistRoleItem");
RoverlikeRoleSelectInfoItem_1 = require("./Item/RoverlikeRoleSelectInfoItem");
RoverlikeRoleSelectPanels_1 = require("./Item/RoverlikeRoleSelectPanels");
ROLE_TYPE_INDEX_LIGHT = 0;
ROLE_TYPE_INDEX_DARK = 1;
class RoverlikeRoleSelectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.ZAt = void 0;
        this._s1 = void 0;
        this.u1d = void 0;
        this.Yqv = void 0;
        this.zqv = void 0;
        this.MKi = void 0;
        this.Jqv = void 0;
        this.Zqv = void 0;
        this.eOv = 0;
        this.tOv = [];
        this.kry = 0;
        this.Gry = new Set;
        this.iOv = e =>
        {
            1 === e && (this.rOv(this.oOv(ROLE_TYPE_INDEX_LIGHT)); this.PlayOrReplaySequence("Switch"))
        };
        this.nOv = e =>
        {
            1 === e && (this.rOv(this.oOv(ROLE_TYPE_INDEX_DARK)); this.PlayOrReplaySequence("Switch"))
        };
        this.p5t = e =>
        {
            this.qry(this.eOv) ? (this.OpenParam?.OnConfirm?.(this.eOv); this.CloseMe()) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RoleSelect_LockedTip")
        };
        this.I5t = () =>
        {
            this.CloseMe()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIExtendToggle], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [9, UE.UIItem], [10, UE.UIGridLayout], [11, UE.UIItem], [12, UE.UIGridLayout], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.iOv], [2;
this.nOv]]
    }
    async OnBeforeStartAsync()
    {
        this._s1 = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectTitlePanel;
        this.u1d = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectUnlockPanel;
        this.Yqv = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectElementTogglePanel;
        this.zqv = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectElementTogglePanel, await Promise.all([this._s1.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
this.u1d.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
this.Yqv.CreateThenShowByActorAsync(this.GetExtendToggle(1).GetOwner());
this.zqv.CreateThenShowByActorAsync(this.GetExtendToggle(2).GetOwner())])
    }
    OnStart()
    {
        this.tOv = (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList() ?? []).map(e => e.Id);
        var e = this.OpenParam;
        this.kry = e?.InstId ?? 0;
        this.Ory();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.I5t);
        this.lqe.SetTitleLocalText("RoverRogue_RoleSelect_Title");
        this.ZAt = new ButtonItem_1.ButtonItem(this.GetButton(15).RootUIComp);
        this.ZAt.SetFunction(this.p5t);
        this.GetExtendToggle(1)?.CanExecuteChange.Bind(() => this.eOv !== this.oOv(ROLE_TYPE_INDEX_LIGHT));
        this.GetExtendToggle(2)?.CanExecuteChange.Bind(() => this.eOv !== this.oOv(ROLE_TYPE_INDEX_DARK));
        this.DdC();
        this.aOv();
        this.hOv();
        this.rOv(this.lOv())
    }
    OnBeforeDestroy()
    {
        this.lqe = void 0;
        this.ZAt = void 0;
        this._s1 = void 0;
        this.u1d = void 0;
        this.Yqv = void 0;
        this.zqv = void 0;
        this.MKi = void 0;
        this.Jqv = void 0;
        this.Zqv = void 0
    }
    DdC()
    {
        var e = this.GetScrollViewWithScrollbar(8).GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.MKi = new GenericLayout_1.GenericLayout(e, () => new RoverlikeRoleSelectInfoItem_1.RoverlikeRoleSelectInfoItem; this.GetItem(9).GetOwner())
    }
    aOv()
    {
        this.Jqv = new GenericLayout_1.GenericLayout(this.GetGridLayout(10), () => new RoverlikeRoleSelectAssistRoleItem_1.RoverlikeRoleSelectAssistRoleItem; this.GetItem(11).GetOwner());
        this.Zqv = new GenericLayout_1.GenericLayout(this.GetGridLayout(12), () => new RoverlikeRoleSelectAssistRoleItem_1.RoverlikeRoleSelectAssistRoleItem; this.GetItem(13).GetOwner())
    }
    lOv()
    {
        var e = this.OpenParam?.DefaultRoleTypeId;
        return void 0 !== e && this.tOv.includes(e) || 0 < (e = ModelManager_1.ModelManager.RoverlikeModel?.GetLastPassRoleTypeId() ?? 0) && this.tOv.includes(e) ? e : this.oOv(ROLE_TYPE_INDEX_LIGHT)
    }
    oOv(e)
    {
        var t = this.tOv[e];
        return void 0 !== t ? t : e === ROLE_TYPE_INDEX_LIGHT ? 1 : 2
    }
    rOv(e)
    {
        var t = (this.eOv = e) === this.oOv(ROLE_TYPE_INDEX_LIGHT);
        i = (this.GetExtendToggle(1)?.SetToggleStateForce(t ? 1 : 0, !1); this.GetExtendToggle(2)?.SetToggleStateForce(t ? 0 : 1, !1); this._Ov(e));
        this.pB1();
        this._s1?.RefreshElement(t, i);
        this.zPv(i);
        this.uOv(e);
        this.FBg(e, i)
    }
    pB1()
    {
        var e = this.oOv(ROLE_TYPE_INDEX_LIGHT);
        t = this.oOv(ROLE_TYPE_INDEX_DARK);
        i = this.eOv === e;
        this.GetItem(5)?.SetUIActive(i && this.qry(e));
        this.GetItem(6)?.SetUIActive(!i && this.qry(t))
    }
    hOv()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel?.GetMainRoleId() === RoverlikeDefine_1.ROVERLIKE_ROLE_ID_MALE;
        this.GetItem(3)?.SetUIActive(e);
        this.GetItem(4)?.SetUIActive(!e)
    }
    zPv(e)
    {
        this.MKi?.RefreshByData(this.eAv(e))
    }
    eAv(e)
    {
        if (!e) return [];
        var t = e.SkillTitleList ?? [];
        i = e.SkillDescList ?? [];
        s = [];
        o = Math.min(t.length, i.length);
        for (let e = 0; e < o; e++) s.push(
        {
            TitleTextId: t[e],
            DescTextId: i[e]
        });
        return s
    }
    uOv(e)
    {
        var t;
        i = this.CNe?.Id ?? 0;
        s = [];
        o = [];
        for (const r of ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigList() ?? []) r.Id === RoverlikeDefine_1.ROVERLIKE_ROLE_SELECT_HIDDEN_BLESS_ROLE_ID || 0 < i && r.ActivityId !== i || (t = r.EnableRoleType ?? []).includes(e) && (1 < t.length ? s : o).push(
        {
            BlessRoleId: r.Id
        });
        this.Jqv?.RefreshByData(s);
        this.Zqv?.RefreshByData(o)
    }
    FBg(e, t)
    {
        var i = this.qry(e);
        this.u1d?.SetActive(!i), i || (e = this.CNe?.IsRoleTypeUnlocked(e) ?? !1; this.u1d?.RefreshUnlockDesc(e ? "RoverRogue_ElementLocked" : t?.UnlockDesc ?? ""));
        this.Yqv?.SetLocked(!this.qry(this.oOv(ROLE_TYPE_INDEX_LIGHT)));
        this.zqv?.SetLocked(!this.qry(this.oOv(ROLE_TYPE_INDEX_DARK)));
        this.ZAt?.SetActive(i)
    }
    _Ov(e)
    {
        return ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(e)
    }
    Ory()
    {
        this.Gry.clear();
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.kry)?.RoverList ?? [];
        if (!(e.length <= 0))
            for (const t of e) this.Gry.add(t)
    }
    qry(e)
    {
        return this.Gry.has(e)
    }
}
exports.RoverlikeRoleSelectView = RoverlikeRoleSelectView;
//# sourceMappingURL=RoverlikeRoleSelectView.js.map
