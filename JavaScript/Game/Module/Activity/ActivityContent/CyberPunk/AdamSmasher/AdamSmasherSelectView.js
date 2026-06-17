"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdamSmasherLockBtnPanel = exports.AdamSmasherStageItem = exports.AdamSmasherSelectView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../Core/Common/Log");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../GlobalData");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
UiSceneManager_1 = require("../../../../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../../../../UiModel/UiModelUtil");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
CyberPunkController_1 = require("../CyberPunkController");
CyberPunkDefine_1 = require("../CyberPunkDefine");
AdamSmasherController_1 = require("./AdamSmasherController");
class AdamSmasherSelectView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.A3p = void 0;
        this.SUC = void 0;
        this.D3p = void 0;
        this.T8e = void 0;
        this.x3p = [];
        this.B3p = 1;
        this.XHp = [];
        this.xQp = [];
        this.c1o = new UE.TransformDouble(new UE.Rotator(0, 0, 0), new UE.VectorDouble(0, 0, 0), new UE.VectorDouble(1, 1, 1));
        this.ChangeStageId = e =>
        {

            this.B3p = e;
            this.k3p();
            this.q3p();
            this.HWp()
        };
        this.PiC = () =>
        {

            UiManager_1.UiManager.OpenView("AdamSmasherFormationView"; this.B3p)
        };
        this.fFo = () =>
        {

            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(0)
        };
        this.I5t = () =>
        {

            var e;
            AdamSmasherController_1.AdamSmasherController.IsInAdamSmasherDungeon() ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(506)).FunctionMap.set(2, () =>
            {

                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
                {

                    this.CloseMe()
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this.CloseMe()
        };
        this.g3e = e =>
        {

            e.has(CyberPunkController_1.CyberPunkController.CurrentActivityId) && (AdamSmasherController_1.AdamSmasherController.IsInAdamSmasherDungeon() ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon() : ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView())
        };
        this.vz1 = () => new AdamSmasherStageItem;
        this.rOe = () =>
        {

            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () => AdamSmasherController_1.AdamSmasherController.IsStageCleared(this.B3p), e
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIText], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIText], [9, UE.UIText], [10, UE.UIText], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIButtonComponent], [14, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.A3p = new ButtonItem_1.ButtonItem;
        this.SUC = new AdamSmasherLockBtnPanel;
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11); this.rOe), await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.A3p.CreateThenShowByActorAsync(this.GetButton(13).RootUIComp.GetOwner());
this.SUC.CreateThenShowByActorAsync(this.GetItem(14).GetOwner())])
    }
    OnStart()
    {

        (ModelManager_1.ModelManager.ActivityModel?.GetActivityById(CyberPunkController_1.CyberPunkController.CurrentActivityId))?.CheckIfClose() && AdamSmasherController_1.AdamSmasherController.IsInAdamSmasherDungeon() && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
        {

            this.CloseMe()
        });
        this.lqe.SetCloseCallBack(this.I5t);
        this.lqe.SetHelpCallBack(this.fFo);
        this.lqe.SetHomeBtnShowState(!0);
        this.A3p.SetFunction(this.PiC), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "AdamChallenge_Name");
        this.D3p = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.vz1);
        this.G3p();
        this.Og();
        this.Bl0()
    }
    Bl0()
    {

        LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.CyberPunkBossEntranceFirstClicked, !1) || (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.CyberPunkBossEntranceFirstClicked, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, CyberPunkController_1.CyberPunkController.CurrentActivityId))
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.g3e)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.g3e)
    }
    OnBeforeDestroy()
    {

        this.BQp();
        this.jWp("[AdamSmasherSelectView.OnBeforeDestroy]")
    }
    G3p()
    {

        if (this.x3p = ConfigManager_1.ConfigManager.CyberPunkConfig.GetStageConfigList(CyberPunkController_1.CyberPunkController.CurrentActivityId) ?? []; 0 === this.x3p.length) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 99, "[AdamSmasherSelectView] 关卡列表为空");
        else
        {

            let t = 0;
            for (let e = this.x3p.length - 1; 0 <= e; e--)
            {

                var i = this.x3p[e];
                if (AdamSmasherController_1.AdamSmasherController.IsStageUnlocked(i.Id))
                {

                    t = i.Id;
                    break
                }
            }
            0 === t && 0 < this.x3p.length && (t = this.x3p[0].Id);
            this.B3p = t
        }
    }
    OnHandleLoadScene()
    {

        UiSceneManager_1.UiSceneManager.HasAdamSmasherSkeletalHandle() || UiSceneManager_1.UiSceneManager.InitAdamSmasherSkeletalHandle();
        var e = UiSceneManager_1.UiSceneManager.GetAdamSmasherSkeletalHandle();
        e?.Model && UiModelUtil_1.UiModelUtil.SetTransformByTag(e.Model, "MonsterCase");
        this.HWp()
    }
    OnHandleReleaseScene()
    {

        this.BQp();
        this.jWp("[AdamSmasherSelectView.OnHandleReleaseScene]"), UiSceneManager_1.UiSceneManager.DestroyAdamSmasherSkeletalHandle()
    }
    Og()
    {

        this.O3p();
        this.q3p();
        this.tEC()
    }
    O3p()
    {

        var e = this.x3p.map((e, t) => (
        {

            StageId: e.Id,
            IndexText: (t + 1).toString(),
            Name: e.Title ?? "",
            IsUnlocked: AdamSmasherController_1.AdamSmasherController.IsStageUnlocked(e.Id),
            IsHard: 1 === e.IsHard
        }));
        this.D3p.RefreshByData(e, () =>
        {

            this.k3p()
        })
    }
    q3p()
    {

        this.RPd()
    }
    RPd()
    {

        var e = ConfigManager_1.ConfigManager.CyberPunkConfig.GetStageConfig(this.B3p);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "AdamChallenge_Level", e.Level), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Title), 0 < e.BuffNum.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), e.BuffDesc, ...e.BuffNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), e.BuffDesc), (e = AdamSmasherController_1.AdamSmasherController.GetStageRecordText(this.B3p)) ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "AdamChallenge_BestScore"); this.GetText(10).SetText(e)) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "NoPassRecord"); this.GetText(10).SetText("")); this.KGt(); this.F3p())
    }
    KGt()
    {

        var e = AdamSmasherController_1.AdamSmasherController.GetSelectedStageRewardPreview(this.B3p);
        e && 0 < e.length && this.T8e.RefreshByData(e)
    }
    F3p()
    {

        var e = AdamSmasherController_1.AdamSmasherController.IsStageUnlocked(this.B3p);
        this.A3p?.SetEnableClick(e);
        this.GetButton(13)?.RootUIComp.SetUIActive(e);
        this.SUC?.SetUiActive(!e)
    }
    tEC()
    {

        var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetTimeVisibleAndRemainTimeText();
        e && this.GetText(3)?.SetText(e)
    }
    k3p()
    {

        for (const e of this.D3p?.GetLayoutItemList() ?? []) e.SetToggleActive(e.GetStageId() === this.B3p)
    }
    async HWp()
    {

        var e = this.$Wp();
        e && (this.WWp(e), await this.KWp(e))
    }
    $Wp()
    {

        return ConfigManager_1.ConfigManager.CyberPunkConfig.GetStageConfig(this.B3p)
    }
    WWp(e)
    {

        e = this.QWp(e);
        this.jWp("[AdamSmasherSelectView.RefreshSceneEffects]"), e.LordUiSceneEffect && !StringUtils_1.StringUtils.IsBlank(e.LordUiSceneEffect) && this.XHp.push(EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.c1o, e.LordUiSceneEffect, "AdamSmasherSceneEffect", void 0, 1))
    }
    async KWp(t)
    {

        var e = this.QWp(t);
        i = UiSceneManager_1.UiSceneManager.GetAdamSmasherSkeletalHandle();
        if (i?.Model && !(e.MeshId <= 0))
        {

            var i = i.Model;
            r = i.CheckGetComponent(0);
            const s = i.CheckGetComponent(2);
            o = i.CheckGetComponent(1);
            a = i.CheckGetComponent(10);
            if (r && s && o && a)
            {

                const n = e.MaterialController;
                if (r.ModelConfigId === e.MeshId) this.XWp(t, o);
                this.kQp(n, s);
                else
                {

                    const l = e.StandAnim;
                    i = StringUtils_1.StringUtils.IsBlank(l) ? [] : [l];
                    StringUtils_1.StringUtils.IsBlank(n) || i.push(n);
                    const h = new CustomPromise_1.CustomPromise;
                    s.LoadModelByModelId(e.MeshId, !0, () =>
                    {

                        var e;
                        this.XWp(t, o), StringUtils_1.StringUtils.IsBlank(l) || ((e = s.GetLoadedResource(l)) ? a.PlayAnimation(e, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 99, "[AdamSmasherSelectView] 待机动画预加载失败", ["StageId", t.Id], ["StandAnim", l]));
                        this.kQp(n, s);
                        h.SetResult()
                    }, i), await h.Promise
                }
            }
        }
    }
    XWp(e, t)
    {

        var e = this.QWp(e);
        e.Location.length < 3 || e.Rotator.length < 3 || e.Zoom.length < 3 || (e = new UE.Transform(new UE.Rotator(e.Rotator[0], e.Rotator[1], e.Rotator[2]), new UE.Vector(e.Location[0], e.Location[1], e.Location[2]), new UE.Vector(e.Zoom[0], e.Zoom[1], e.Zoom[2])); t.SetAllMeshComponentRelativeTransform(e, !1, void 0, !1))
    }
    jWp(e)
    {

        for (const t of this.XHp) EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, e, !0);
        this.XHp.length = 0
    }
    kQp(e, t)
    {

        var i;
        this.BQp(), StringUtils_1.StringUtils.IsBlank(e) || (i = UiSceneManager_1.UiSceneManager.GetAdamSmasherSkeletalHandle()?.Model?.CheckGetComponent(5), (t = t.GetLoadedResource(e)) ? (i = i?.AddRenderingMaterialByData(t)) && this.xQp.push(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 99, "[AdamSmasherSelectView] 材质控制器加载失败", ["MaterialController", e]))
    }
    BQp()
    {

        if (!(this.xQp.length <= 0))
        {

            var e = UiSceneManager_1.UiSceneManager.GetAdamSmasherSkeletalHandle()?.Model?.CheckGetComponent(5);
            for (const t of this.xQp) e?.RemoveRenderingMaterial(t);
            this.xQp.length = 0
        }
    }
    QWp(e)
    {

        return {

            MeshId: e.MeshId ?? 0,
            StandAnim: e.StandAnim ?? "",
            Zoom: e.Zoom ?? [],
            Location: e.Location ?? [],
            Rotator: e.Rotator ?? [],
            LordUiSceneEffect: e.LordUISceneEffect ?? "",
            MaterialController: e.MaterialController ?? ""
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {

        return !(e.length <= 0) && "BackToBattleViewBtn" === e[0] && (e = UE.LGUIBPLibrary.GetComponentInChildren(this.GetRootActor(), UE.TsUiHomeHelper_C.StaticClass(), !1)?.GetOwner()) && (e = UE.LGUIBPLibrary.GetComponentInChildren(e, UE.UIButtonComponent.StaticClass(), !1)?.GetRootComponent()) ? [e, e] : void 0
    }
}
exports.AdamSmasherSelectView = AdamSmasherSelectView;
class AdamSmasherStageItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.OnStageClick = void 0;
        this.Ns_ = void 0;
        this.N8e = e =>
        {

            this.Ns_ && UiManager_1.UiManager.GetViewByName("AdamSmasherSelectView").ChangeStageId(this.Ns_.StageId)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [1, UE.UIText], [2, UE.UIText], [7, UE.UIItem], [0, UE.UIExtendToggle], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UISprite], [11, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    GetStageId()
    {

        return this.Ns_?.StageId ?? 0
    }
    Refresh(e, t, i)
    {

        this.Ns_ = e;
        this.GetText(1)?.SetText(e.IsHard ? "" : e.IndexText), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name);
        this.GetText(1).useChangeColor = e.IsUnlocked && !e.IsHard;
        this.GetText(2).useChangeColor = e.IsUnlocked && !e.IsHard;
        this.GetText(2).SetColor(e.IsHard ? UE.Color.FromHex("#ff606f") : UE.Color.FromHex("#666666FF"));
        this.GetItem(3)?.SetUIActive(!e.IsUnlocked && !e.IsHard);
        this.GetItem(4)?.SetUIActive(e.IsUnlocked && !e.IsHard);
        this.GetItem(6)?.SetUIActive(AdamSmasherController_1.AdamSmasherController.IsStageCleared(e.StageId));
        this.GetItem(8)?.SetUIActive(e.IsHard);
        this.GetItem(9)?.SetUIActive(e.IsHard && !e.IsUnlocked);
        this.RefreshDecorationSprite(e)
    }
    RefreshDecorationSprite(e)
    {

        var t = CyberPunkDefine_1.CHALLENGE_ITEM_SPRITE_PATH + (e.IsHard ? "/SP_TogLevelSelDecoSP.SP_TogLevelSelDecoSP" : "/SP_TogLevelSelDecoNor.SP_TogLevelSelDecoNor");
        t = (this.SetSpriteByPath(t; this.GetSprite(10), !1), CyberPunkDefine_1.CHALLENGE_ITEM_SPRITE_PATH + (e.IsHard ? "/SP_IconTogFinishSP.SP_IconTogFinishSP" : "/SP_IconTogFinishNor.SP_IconTogFinishNor"));
        this.SetSpriteByPath(t; this.GetSprite(11), !1)
    }
    SetToggleActive(e)
    {

        var t;
        this.Ns_ && (t = e ? 1 : 0; this.GetExtendToggle(0)?.SetToggleState(t); t = (e || this.Ns_.IsUnlocked) && !this.Ns_.IsHard; this.GetText(1).useChangeColor = t; this.GetText(2).useChangeColor = t)
    }
}
exports.AdamSmasherStageItem = AdamSmasherStageItem;
class AdamSmasherLockBtnPanel extends UiPanelBase_1.UiPanelBase
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIItem]]
    }
    OnStart()
    {

        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "AdamChallenge_Lock");
        this.GetItem(2).SetUIActive(!1)
    }
}
exports.AdamSmasherLockBtnPanel = AdamSmasherLockBtnPanel;
//# sourceMappingURL=AdamSmasherSelectView.js.map
