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
        this.F$v = void 0;
        this.N$v = void 0;
        this.MKi = void 0;
        this.V$v = void 0;
        this.H$v = void 0;
        this.j$v = 0;
        this.$$v = [];
        this.b3y = 0;
        this.P3y = new Set;
        this.W$v = e =>
        {
            1 === e && (this.K$v(this.Q$v(ROLE_TYPE_INDEX_LIGHT)); this.PlayOrReplaySequence("Switch"))
        };
        this.X$v = e =>
        {
            1 === e && (this.K$v(this.Q$v(ROLE_TYPE_INDEX_DARK)); this.PlayOrReplaySequence("Switch"))
        };
        this.p5t = e =>
        {
            this.D3y(this.j$v) ? (this.OpenParam?.OnConfirm?.(this.j$v); this.CloseMe()) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RoleSelect_LockedTip")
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
this.W$v], [2;
this.X$v]]
    }
    async OnBeforeStartAsync()
    {
        this._s1 = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectTitlePanel;
        this.u1d = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectUnlockPanel;
        this.F$v = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectElementTogglePanel;
        this.N$v = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectElementTogglePanel, await Promise.all([this._s1.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
this.u1d.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
this.F$v.CreateThenShowByActorAsync(this.GetExtendToggle(1).GetOwner());
this.N$v.CreateThenShowByActorAsync(this.GetExtendToggle(2).GetOwner())])
    }
    OnStart()
    {
        this.$$v = (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList() ?? []).map(e => e.Id);
        var e = this.OpenParam;
        this.b3y = e?.InstId ?? 0;
        this.A3y();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.I5t);
        this.ZAt = new ButtonItem_1.ButtonItem(this.GetButton(15).RootUIComp);
        this.ZAt.SetFunction(this.p5t);
        this.GetExtendToggle(1)?.CanExecuteChange.Bind(() => this.j$v !== this.Q$v(ROLE_TYPE_INDEX_LIGHT));
        this.GetExtendToggle(2)?.CanExecuteChange.Bind(() => this.j$v !== this.Q$v(ROLE_TYPE_INDEX_DARK));
        this.DdC();
        this.z$v();
        this.J$v();
        this.K$v(this.Z$v())
    }
    OnBeforeDestroy()
    {
        this.lqe = void 0;
        this.ZAt = void 0;
        this._s1 = void 0;
        this.u1d = void 0;
        this.F$v = void 0;
        this.N$v = void 0;
        this.MKi = void 0;
        this.V$v = void 0;
        this.H$v = void 0
    }
    DdC()
    {
        var e = this.GetScrollViewWithScrollbar(8).GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.MKi = new GenericLayout_1.GenericLayout(e, () => new RoverlikeRoleSelectInfoItem_1.RoverlikeRoleSelectInfoItem; this.GetItem(9).GetOwner())
    }
    z$v()
    {
        this.V$v = new GenericLayout_1.GenericLayout(this.GetGridLayout(10), () => new RoverlikeRoleSelectAssistRoleItem_1.RoverlikeRoleSelectAssistRoleItem; this.GetItem(11).GetOwner());
        this.H$v = new GenericLayout_1.GenericLayout(this.GetGridLayout(12), () => new RoverlikeRoleSelectAssistRoleItem_1.RoverlikeRoleSelectAssistRoleItem; this.GetItem(13).GetOwner())
    }
    Z$v()
    {
        var e = this.OpenParam?.DefaultRoleTypeId;
        return void 0 !== e && this.$$v.includes(e) || 0 < (e = ModelManager_1.ModelManager.RoverlikeModel?.GetLastPassRoleTypeId() ?? 0) && this.$$v.includes(e) ? e : this.Q$v(ROLE_TYPE_INDEX_LIGHT)
    }
    Q$v(e)
    {
        var t = this.$$v[e];
        return void 0 !== t ? t : e === ROLE_TYPE_INDEX_LIGHT ? 1 : 2
    }
    K$v(e)
    {
        var t = (this.j$v = e) === this.Q$v(ROLE_TYPE_INDEX_LIGHT);
        i = (this.GetExtendToggle(1)?.SetToggleStateForce(t ? 1 : 0, !1); this.GetExtendToggle(2)?.SetToggleStateForce(t ? 0 : 1, !1); this.eWv(e));
        this.pB1();
        this._s1?.RefreshElement(t, i);
        this.sFv(i);
        this.tWv(e);
        this.FBg(e, i)
    }
    pB1()
    {
        var e = this.Q$v(ROLE_TYPE_INDEX_LIGHT);
        t = this.Q$v(ROLE_TYPE_INDEX_DARK);
        i = this.j$v === e;
        this.GetItem(5)?.SetUIActive(i && this.D3y(e));
        this.GetItem(6)?.SetUIActive(!i && this.D3y(t))
    }
    J$v()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel?.GetMainRoleId() === RoverlikeDefine_1.ROVERLIKE_ROLE_ID_MALE;
        this.GetItem(3)?.SetUIActive(e);
        this.GetItem(4)?.SetUIActive(!e)
    }
    sFv(e)
    {
        this.MKi?.RefreshByData(this.lFv(e))
    }
    lFv(e)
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
    tWv(e)
    {
        var t;
        i = this.CNe?.Id ?? 0;
        s = [];
        o = [];
        for (const r of ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigList() ?? []) r.Id === RoverlikeDefine_1.ROVERLIKE_ROLE_SELECT_HIDDEN_BLESS_ROLE_ID || 0 < i && r.ActivityId !== i || (t = r.EnableRoleType ?? []).includes(e) && (1 < t.length ? s : o).push(
        {
            BlessRoleId: r.Id
        });
        this.V$v?.RefreshByData(s);
        this.H$v?.RefreshByData(o)
    }
    FBg(e, t)
    {
        var i = this.D3y(e);
        this.u1d?.SetActive(!i), i || (e = this.CNe?.IsRoleTypeUnlocked(e) ?? !1; this.u1d?.RefreshUnlockDesc(e ? "RoverRogue_ElementLocked" : t?.UnlockDesc ?? ""));
        this.F$v?.SetLocked(!this.D3y(this.Q$v(ROLE_TYPE_INDEX_LIGHT)));
        this.N$v?.SetLocked(!this.D3y(this.Q$v(ROLE_TYPE_INDEX_DARK)));
        this.ZAt?.SetActive(i)
    }
    eWv(e)
    {
        return ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(e)
    }
    A3y()
    {
        this.P3y.clear();
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.b3y)?.RoverList ?? [];
        if (!(e.length <= 0))
            for (const t of e) this.P3y.add(t)
    }
    D3y(e)
    {
        return this.P3y.has(e)
    }
}
exports.RoverlikeRoleSelectView = RoverlikeRoleSelectView;
//# sourceMappingURL=RoverlikeRoleSelectView.js.map
