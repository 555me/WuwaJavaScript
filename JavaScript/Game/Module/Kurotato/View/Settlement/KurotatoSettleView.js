"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoSettleView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
ScreenShotManager_1 = require("../../../ScreenShot/ScreenShotManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
KurotatoUtil_1 = require("../../KurotatoUtil");
KurotatoLevelSelectView_1 = require("../KurotatoLevelSelect/KurotatoLevelSelectView");
KurotatoSettleRightPanel_1 = require("./KurotatoSettleRightPanel");
class KurotatoSettleView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.JAu = new KurotatoSettleRightPanel_1.KurotatoSettleRightPanel;
        this.O_p = new ButtonItem_1.ButtonItem;
        this.F_p = new ButtonItem_1.ButtonItem;
        this.N_p = new ButtonItem_1.ButtonItem;
        this.R0m = void 0;
        this.V_p = void 0;
        this.H_p = !1;
        this.T_p = 0;
        this.w$p = 0;
        this.f$a = "";
        this.uk0 = !1;
        this.OWe = () => new AttributeItem;
        this.t1o = () => new SkillItem;
        this.j_p = () =>
        {
            this.b_c()
        };
        this.ck0 = () =>
        {
            this.OWt()
        };
        this.$_p = () =>
        {
            this.H_p = !this.H_p;
            this.W_p()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.SpineSkeletonAnimationComponent], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIGridLayout], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIText]];
        this.BtnBindInfo = [[1;
this.j_p], [4;
this.$_p]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFirstShare; this.ck0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFirstShare; this.ck0)
    }
    async OnBeforeStartAsync()
    {
        this.iZa(), await Promise.all([this.K_p();
this.Q_p();
this.X_p();
this.Y_p()])
    }
    iZa()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData();
        e = 0 < (e?.UnlockRoles?.length ?? 0) || 0 < (e?.UnlockWeapons?.length ?? 0) || 0 < (e?.UnlockItems?.length ?? 0);
        e = (this.T_p = e ? 0 : 1, ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId());
        e = (this.w$p = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()?.GetNextLevelId(e) ?? 0; this.f$a = TimeUtil_1.TimeUtil.DateFormat2(new Date(TimeUtil_1.TimeUtil.GetServerTimeStamp())), ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()?.GetKurotatoLevelData(e));
        this.uk0 = e?.IsEndless ?? !1
    }
    async K_p()
    {
        await this.JAu.CreateThenShowByActorAsync(this.GetItem(10).GetOwner(); this.T_p)
    }
    async Q_p()
    {
        await this.O_p.CreateThenShowByActorAsync(this.GetItem(12).GetOwner());
        this.O_p.SetFunction(() =>
        {
            this.T_p = 1;
            this.JAu.SetPageState(1);
            this.mGe();
            this.cGu();
            this.PlaySequence("Switch")
        })
    }
    async X_p()
    {
        await this.F_p.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
        this.F_p.SetFunction(() =>
        {
            ControllerHolder_1.ControllerHolder.KurotatoController.LeaveInstanceDungeon()
        })
    }
    async Y_p()
    {
        await this.N_p.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
        this.N_p.SetFunction(() =>
        {
            var e, t;
            ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.IsPass && 0 !== this.w$p ? (e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()?.GetKurotatoLevelData(this.w$p)) && ((t = new KurotatoLevelSelectView_1.KurotatoLevelSelectViewData).LevelMode = e.LevelGroup; t.LevelId = this.w$p, UiManager_1.UiManager.OpenView("KurotatoLevelSelectView", t)) : ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoReChallenge(!1)
        })
    }
    OnStart()
    {
        this.sdC();
        this.z_p();
        this.mGe();
        this.U5t();
        this.CdC();
        this.J_p();
        this.W_p();
        this.cGu();
        this.OWt();
        this.sBv()
    }
    sdC()
    {
        this.R0m = new GenericLayout_1.GenericLayout(this.GetGridLayout(5); this.OWe)
    }
    z_p()
    {
        this.V_p = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8); this.t1o)
    }
    CdC()
    {
        const i = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.PropertyMap;
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(e => 1 === e.RoleType).map(e =>
        {
            var t = i ? i.get(e.Id) : void 0;
            return {
                AttrId: e.Id,
                Value: t ?? ModelManager_1.ModelManager.KurotatoModel.GetSystemPropertyValue(e.Id),
                IsRecommend: !1
            }
        });
        this.R0m.RefreshByData(e)
    }
    J_p()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetRoleId();
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e);
        this.V_p.RefreshByData([KurotatoUtil_1.KurotatoUtil.GetCardDesc(e.Desc, e.DescParams)])
    }
    mGe()
    {
        0 === this.T_p ? this.GetText(16).ShowTextNew("Kurotato_FinishprefabTilte_GetAll") : this.GetText(16).ShowTextNew("Kurotato_FinishprefabTilte_All")
    }
    U5t()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetRoleId();
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e);
        e = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(e);
        e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.GetRoleSkinId());
        const i = this.GetSpine(0);
        var r = i.GetOwner().GetComponentByClass(UE.UIItem.StaticClass());
        a = e.SpineParam;
        r.SetAnchorOffsetX(a[0]);
        r.SetAnchorOffsetY(a[1]);
        r.SetUIItemScale(new UE.Vector(a[2], a[2], a[2]));
        this.SetSpineAssetByPath(e.FormationSpineAtlas, e.FormationSpineSkeletonData, i).then(() =>
        {
            i.SetAnimation(0, "idle", !0)
        });
        this.GetText(2).ShowTextNew(t.Name);
        this.GetText(3).SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Kurotato_Lv") + ModelManager_1.ModelManager.KurotatoModel.BattleData.GetRoleLevel().toString())
    }
    W_p()
    {
        this.R0m?.SetActive(!this.H_p);
        this.GetItem(7).SetUIActive(this.H_p)
    }
    cGu()
    {
        this.O_p.GetRootItem().SetUIActive(0 === this.T_p);
        this.F_p.GetRootItem().SetUIActive(1 === this.T_p);
        this.N_p.GetRootItem().SetUIActive(1 === this.T_p && 0 !== this.w$p), ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.IsPass && 0 !== this.w$p ? this.N_p.SetLocalTextNew("PrefabTextItem_2819293743_Text") : this.N_p.SetLocalTextNew("Kurotato_finishbutton_back")
    }
    OWt()
    {
        this.GetButton(1)?.RootUIComp.SetUIActive(this.uk0);
        this.GetItem(15)?.SetUIActive(!1)
    }
    sBv()
    {
        var e;
        this.uk0 ? AudioSystem_1.AudioSystem.PostEvent("play_ui_tudou_settlement_start") : (e = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.IsPass ?? !1, AudioSystem_1.AudioSystem.PostEvent(e ? "play_ui_tudou_settlement_success_start" : "play_ui_tudou_settlement_fail_start"))
    }
    TJu(e)
    {
        this.GetButton(1)?.RootUIComp.SetUIActive(e);
        this.GetItem(15)?.SetUIActive(!1);
        this.GetButton(4)?.RootUIComp.SetUIActive(e);
        this.GetItem(11)?.SetUIActive(e)
    }
    b_c()
    {
        var e = new UiAsyncTask_1.UiAsyncTask("OpenShareView", async () =>
        {
            await this.L_c()
        });
        this.RunAsyncTask(e)
    }
    async L_c()
    {
        this.TJu(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try
        {
            await this.c2a();
            var e = {
                ScreenShot: !1,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                BabelTowerSettlementViewData: void 0,
                PrepareFullScreenShot: !0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0,
                ExternalTexture: await ScreenShotManager_1.ScreenShotManager.TakeFullScreenShotToTextureAsync(),
                DateText: this.f$a,
                ShareId: 9
            };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", e)
        }
        catch (e)
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Kurotato", 72, "打开分享界面异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 72, "打开分享界面异常", ["error", e])
        }
        finally
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0);
            this.TJu(!0)
        }
    }
    async c2a()
    {
        return new Promise(e =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                e()
            })
        })
    }
}
exports.KurotatoSettleView = KurotatoSettleView;
class AttributeItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(e, t, i)
    {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(e.AttrId);
        this.SetTextureByPath(r.Icon; this.GetTexture(0));
        this.GetText(1).ShowTextNew(r.ShowName);
        this.GetText(2).SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(e.AttrId, e.Value))
    }
}
class SkillItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        var e = {
            UiText: this.GetText(0),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    Refresh(e, t, i)
    {
        this.GetText(0).SetText(e)
    }
}
//# sourceMappingURL=KurotatoSettleView.js.map
