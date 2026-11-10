"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoleHandBookView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
HelpController_1 = require("../../../../../Help/HelpController");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
UiSceneManager_1 = require("../../../../../UiComponent/UiSceneManager");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityFunctionalTypeA_1 = require("../../../UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlOutBackpackPanel_1 = require("../OutBackpack/DangoBrawlOutBackpackPanel");
DangoBrawlRoleItem_1 = require("./DangoBrawlRoleItem");
class DangoBrawlRoleHandBookView extends UiViewBase_1.UiViewBase
{
    constructor(i)
    {
        super(i);
        this.lqe = void 0;
        this.tFe = void 0;
        this.HXl = void 0;
        this.X8u = void 0;
        this.k3v = void 0;
        this.etM = void 0;
        this.ttM = 0;
        this.uVd = void 0;
        this.G3v = 0;
        this.q3v = -1;
        this.LJS = i =>
        {
            this.tFe?.GetUiAnimController()?.Play()
        };
        this.uyi = () =>
        {
            var i = new DangoBrawlRoleItem_1.DangoBrawlRoleItem;
            return i.OnClickRole = this.Ath, i
        };
        this.Ath = i =>
        {
            var t = i.RoleData;
            void 0 !== t && (this.UiViewSequence?.PlaySequence("Switch_L"); this.q3v = i.GridIndex; this.G3v = t.RoleId; this.tFe?.SelectGridProxy(i.GridIndex); this.O3v(t); this.itM(i))
        };
        this.xJS = i =>
        {
            this.UiViewSequence?.PlaySequence("Switch_R"), void 0 !== this.X8u && void 0 !== i.MyItemData && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
            {
                ItemId: i.MyItemData.MyConfigId,
                From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
                ShowCombine: !0,
                ShowSell: !1,
                OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
            }))
        };
        this.iWS = i =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: i.ItemId,
                AllowCombine: !1,
                UseActData: !1,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0
            }))
        };
        this.rtM = () =>
        {
            this.X8u?.SetTipsVisible(!1)
        };
        this.dpt = () =>
        {
            HelpController_1.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.GeneralHelpId)
        };
        this.Ryp = () =>
        {
            HelpController_1.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.ArchiveHelpId)
        };
        this.AMo = () =>
        {
            this.CloseMe()
        };
        this.D1c = () =>
        {
            this.X8u?.SetTipsVisible(!1);
            this.HXl?.ClearSelection()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    get oQv()
    {
        return this.CNe.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UITexture], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UISprite], [15, UE.UITexture]];
        this.BtnBindInfo = [[12;
this.D1c]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam;
        i = (void 0 !== i && (this.G3v = i.RoleId ?? 0); this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)); this.lqe.SetCloseCallBack(this.AMo); this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.uyi); this.HXl = new DangoBrawlOutBackpackPanel_1.DangoBrawlOutBackpackPanel; this.HXl.OnItemClick = this.xJS; this.HXl.OnItemDeselect = this.rtM; this.uVd = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock; this.F3v());
        await Promise.all([this.lqe.CreateCaptionStateItem(this.Ryp);
this.tFe.RefreshByDataAsync(i);
this.HXl.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.uVd.CreateThenShowByActorAsync(this.GetItem(10).GetOwner());
this.DDl()]);
        this.lqe.SetHelpCallBack(this.dpt);
        let t = 0;
        0 < this.G3v && (t = i.findIndex(i => i.RoleId === this.G3v));
        this.q3v = -1 !== t ? t : 0
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(7));
        this.UiViewSequence?.AddSequenceStartEvent("Start"; this.LJS)
    }
    OnBeforeShow()
    {
        this.tFe?.SelectGridProxy(this.q3v);
        var i = this.F3v();
        i = (0 <= this.q3v && this.q3v < i.length && this.O3v(i[this.q3v]); this.tFe?.GetLayoutItemByIndex(this.q3v));
        void 0 !== i && this.itM(i), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.TryPlayRoleUnlockQueue();
        this.otM(!0)
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(7));
        this.ttM++;
        this.ntM();
        this.N3v();
        this.otM(!1)
    }
    F3v()
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigList(this.CNe.Id);
        t = [];
        e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (const o of i)
        {
            var a = o.Gender;
            a !== e && 2 !== a || (a = this.oQv.IsRoleUnlocked(o.Id), t.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleData,
            {
                RoleId: o.Id,
                SortIndex: o.SortIndex,
                IsUnlocked: a,
                IsShowShadow: !1,
                IsNew: a && this.CNe.HasNewRoleRedDot(o.Id)
            })))
        }
        return t.sort((i, t) => i.SortIndex - t.SortIndex), t
    }
    itM(i)
    {
        var t = i.RoleData;
        void 0 !== t && !0 === t.IsNew && (this.CNe.MarkNewRoleRead(t.RoleId); t.IsNew = !1; i.SetNewVisible(!1))
    }
    O3v(i)
    {
        this.X8u?.SetTipsVisible(!1);
        this.HXl?.ClearSelection();
        var t, e;
        a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(i.RoleId);
        void 0 !== a && (void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(a.OccupationId)) && (this.SetTextureByPath(t.Icon; this.GetTexture(5)); e = UE.Color.FromHex(t.Color); this.GetSprite(14)?.SetColor(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Name)); this.uVd?.SetUiActive(!i.IsUnlocked); this.GetTexture(15).SetUIActive(i.IsUnlocked); this.uVd?.SetTextByTextId(a.UnlockCondDesc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), a.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), a.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), a.Desc); this.V3v(a); this.toy(a.WobblePlateId))
    }
    async V3v(i)
    {
        var t = ++this.ttM;
        e = (this.N3v(); this.ntM(), UiSceneManager_1.UiSceneManager.InitDangoActor(27));
        a = (this.etM = e).Model?.CheckGetComponent(1);
        o = e.Model?.CheckGetComponent(2);
        s = e.Model?.CheckGetComponent(29);
        if (void 0 === o || void 0 === s) this.etM === e && this.ntM();
        else
        {
            s.DangoId = i.Id, a?.SetTransformByTag(DangoBrawlRoleHandBookView.stM), (e.Model?.CheckGetComponent(0))?.SetLoadingIconFollowState(!0), (e.Model?.CheckGetComponent(3))?.SetLoadingOpen(!0);
            const r = new CustomPromise_1.CustomPromise;
            o.LoadModelByModelId(i.ModelId, !0, () =>
            {
                r.SetResult(void 0)
            }), await r.Promise, t !== this.ttM ? this.etM === e && (UiSceneManager_1.UiSceneManager.DestroyDangoActor(e); this.etM = void 0) : (this.etM = void 0; this.k3v = e; this.H3v(i))
        }
    }
    H3v(i)
    {
        const t = this.k3v;
        void 0 !== t && i.MontageIdle && new LoadAsyncPromise_1.LoadAsyncPromise(i.MontageIdle, UE.AnimMontage).Promise.then(i =>
        {
            void 0 !== i && this.k3v === t && t.Model.CheckGetComponent(10)?.PlayMontage(i)
        })
    }
    N3v()
    {
        void 0 !== this.k3v && (UiSceneManager_1.UiSceneManager.DestroyDangoActor(this.k3v); this.k3v = void 0)
    }
    ntM()
    {
        void 0 !== this.etM && (UiSceneManager_1.UiSceneManager.DestroyDangoActor(this.etM); this.etM = void 0)
    }
    otM(i)
    {
        UiSceneManager_1.UiSceneManager.GetActorByTag(DangoBrawlRoleHandBookView.atM)?.SetActorHiddenInGame(!i)
    }
    toy(i)
    {
        this.OJS(i)
    }
    async OJS(i)
    {
        void 0 !== this.HXl && (this.HXl.SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.HXl.SetIconScale(DangoBrawlDefine_1.EDangoBrawlOutIconScale.Role), await this.HXl.RefreshByWobblePlateId(i); i = this.HXl.GetTotalCost(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), DangoBrawlDefine_1.EDangoBrawlTextKey.RoleBagCost, i.toString()))
    }
    async DDl()
    {
        var i = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u = i;
        this.X8u.SetMaskAttach(this.GetButton(12));
        this.X8u.OnCombineInfoClick = this.iWS, await i.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
        this.X8u.SetTipsVisible(!1)
    }
}(exports.DangoBrawlRoleHandBookView = DangoBrawlRoleHandBookView).stM = "Born_Character";
DangoBrawlRoleHandBookView.atM = "Born_CharacterLight";
//# sourceMappingURL=DangoBrawlRoleHandBookView.js.map
