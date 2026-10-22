"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoleView = void 0;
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
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlLevelDetailView_1 = require("../Level/DangoBrawlLevelDetailView");
DangoBrawlOutBackpackPanel_1 = require("../OutBackpack/DangoBrawlOutBackpackPanel");
DangoBrawlRoleItem_1 = require("./DangoBrawlRoleItem");
DANGO_BRAWL_ROLE_SPAWN_POINT_CASE = "Born_Character";
DANGO_BRAWL_ROLE_LIGHT_CASE = "Born_CharacterLight";
class DangoBrawlRoleView extends UiViewBase_1.UiViewBase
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
        this.$3v = 0;
        this.G3v = 0;
        this.q3v = -1;
        this.utM = !1;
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
            var e = i.RoleData;
            void 0 !== e && e.IsUnlocked && (this.q3v = i.GridIndex; this.G3v = e.RoleId; this.tFe?.SelectGridProxy(i.GridIndex); this.O3v(e); this.itM(i))
        };
        this.xJS = i =>
        {
            void 0 !== this.X8u && void 0 !== i.MyItemData && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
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
            var i;
            this.utM ? (i = this.oQv.GetLevelData(this.$3v); i = Object.assign(new DangoBrawlInterface_1.DangoBrawlLevelViewOpenData,
            {
                LevelId: this.$3v,
                IsNormalMode: i?.IsNormalMode ?? !0,
                IfReturnToMainView: !0
            }), UiManager_1.UiManager.OpenView("DangoBrawlLevelView", i, (i, e) =>
            {
                this.CloseMe()
            })) : this.CloseMe()
        };
        this.ctM = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlLevelDetailView", Object.assign(new DangoBrawlLevelDetailView_1.DangoBrawlLevelDetailViewOpenData,
            {
                LevelId: this.$3v,
                RetryCount: 0
            }))
        };
        this.dtM = () =>
        {
            var i = this.$3v;
            e = this.G3v;
            t = this.oQv.GetIsEnterSave();
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestEnterInstanceDungeon(i, t, e)
        };
        this.mtM = () =>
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
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIHorizontalLayout], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIText], [9, UE.UITexture], [10, UE.UITexture], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIText], [16, UE.UIButtonComponent], [17, UE.UIItem], [18, UE.UISprite]];
        this.BtnBindInfo = [[4;
this.ctM], [14;
this.dtM], [16;
this.mtM]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam;
        i = (void 0 !== i && (this.$3v = i.LevelId ?? 0; this.G3v = i.RoleId ?? 0; this.utM = i.IfReturnToLevelView); this.GetButton(14).RootUIComp.SetUIActive(!0); this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)); this.lqe.SetCloseCallBack(this.AMo); this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.uyi); this.HXl = new DangoBrawlOutBackpackPanel_1.DangoBrawlOutBackpackPanel; this.HXl.OnItemClick = this.xJS; this.HXl.OnItemDeselect = this.rtM; this.F3v());
        await Promise.all([this.lqe.CreateCaptionStateItem(this.Ryp);
this.HXl.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
this.tFe.RefreshByDataAsync(i);
this.DDl()]);
        this.lqe.SetHelpCallBack(this.dpt);
        let e = 0;
        0 < this.G3v ? e = i.findIndex(i => i.RoleId === this.G3v) : this.G3v = i[0].RoleId;
        this.q3v = -1 !== e ? e : 0
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(11));
        this.UiViewSequence?.AddSequenceStartEvent("Start"; this.LJS)
    }
    OnBeforeShow()
    {
        this.tFe?.SelectGridProxy(this.q3v);
        var i = this.F3v();
        i = (0 <= this.q3v && this.q3v < i.length && this.O3v(i[this.q3v]); this.tFe?.GetLayoutItemByIndex(this.q3v));
        void 0 !== i && this.itM(i), 0 < this.$3v && this.CNe.HasNewLevelRedDot(this.$3v) && this.CNe.MarkNewLevelRead(this.$3v), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.TryPlayRoleUnlockQueue();
        this.otM(!0)
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(11));
        this.ttM++;
        this.ntM();
        this.N3v();
        this.otM(!1)
    }
    F3v()
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(this.$3v);
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigList(this.CNe.Id);
        t = [];
        a = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (const r of e)
        {
            var s = r.Gender;
            s !== a && 2 !== s || this.oQv.IsRoleUnlocked(r.Id) && (s = Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleData,
            {
                RoleId: r.Id,
                SortIndex: r.SortIndex,
                IsUnlocked: !0,
                IsRecommend: i?.RecommendRoleId.includes(r.Id),
                IsShowShadow: !0,
                IsNew: this.CNe.HasNewRoleRedDot(r.Id)
            }), t.push(s))
        }
        return t.sort((i, e) => i.IsRecommend !== e.IsRecommend ? !0 === i.IsRecommend ? -1 : 1 : i.SortIndex - e.SortIndex), t
    }
    itM(i)
    {
        var e = i.RoleData;
        void 0 !== e && !0 === e.IsNew && (this.CNe.MarkNewRoleRead(e.RoleId); e.IsNew = !1; i.SetNewVisible(!1))
    }
    O3v(i)
    {
        this.X8u?.SetTipsVisible(!1);
        this.HXl?.ClearSelection();
        var e, t, a, s, r;
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(i.RoleId);
        void 0 !== i && (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(i.OccupationId), 0 < this.$3v && void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(this.$3v)) && (r = (s = t.Mode === DangoBrawlDefine_1.EDangoBrawlLevelMode.Normal) ? "T_DangoBrawlLevelSmallBg_Normal" : "T_DangoBrawlLevelSmallBg_Adventure"; r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r); a = s ? "6BCFDB" : "f5c7ff"; s = s ? DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeNormal : DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeAdventure; this.SetTextureByPath(r; this.GetTexture(1)); this.GetText(2).SetColor(UE.Color.FromHex(a)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name)), void 0 !== e && (this.SetTextureByPath(e.Icon; this.GetTexture(9)); r = UE.Color.FromHex(e.Color); this.GetSprite(18)?.SetColor(r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), e.Name)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i.Desc); this.V3v(i); this.toy(i.WobblePlateId))
    }
    async V3v(i)
    {
        var e = ++this.ttM;
        t = (this.N3v(); this.ntM(), UiSceneManager_1.UiSceneManager.InitDangoActor(27));
        a = (this.etM = t).Model.CheckGetComponent(1);
        s = t.Model.CheckGetComponent(2);
        r = t.Model.CheckGetComponent(29);
        if (void 0 === s || void 0 === r) this.etM === t && this.ntM();
        else
        {
            r.DangoId = i.Id, a?.SetTransformByTag(DANGO_BRAWL_ROLE_SPAWN_POINT_CASE), t.Model.CheckGetComponent(0)?.SetLoadingIconFollowState(!0), t.Model.CheckGetComponent(3)?.SetLoadingOpen(!0);
            const o = new CustomPromise_1.CustomPromise;
            s.LoadModelByModelId(i.ModelId, !0, () =>
            {
                o.SetResult(void 0)
            }), await o.Promise, e !== this.ttM ? this.etM === t && (UiSceneManager_1.UiSceneManager.DestroyDangoActor(t); this.etM = void 0) : (this.etM = void 0; this.k3v = t; this.H3v(i))
        }
    }
    H3v(i)
    {
        const e = this.k3v;
        void 0 !== e && i.MontageIdle && new LoadAsyncPromise_1.LoadAsyncPromise(i.MontageIdle, UE.AnimMontage).Promise.then(i =>
        {
            void 0 !== i && this.k3v === e && e.Model.CheckGetComponent(10)?.PlayMontage(i)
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
        UiSceneManager_1.UiSceneManager.GetActorByTag(DANGO_BRAWL_ROLE_LIGHT_CASE)?.SetActorHiddenInGame(!i)
    }
    toy(i)
    {
        this.OJS(i)
    }
    async OJS(i)
    {
        void 0 !== this.HXl && (this.HXl.SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.HXl.SetIconScale(DangoBrawlDefine_1.EDangoBrawlOutIconScale.Role), await this.HXl.RefreshByWobblePlateId(i); i = this.HXl.GetTotalCost(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), DangoBrawlDefine_1.EDangoBrawlTextKey.RoleBagCost, i.toString()))
    }
    async DDl()
    {
        var i = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u = i;
        this.X8u.SetMaskAttach(this.GetButton(16));
        this.X8u.OnCombineInfoClick = this.iWS, await i.CreateThenShowByActorAsync(this.GetItem(17).GetOwner());
        this.X8u.SetTipsVisible(!1)
    }
}
exports.DangoBrawlRoleView = DangoBrawlRoleView;
//# sourceMappingURL=DangoBrawlRoleView.js.map
