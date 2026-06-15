"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoSettleView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ScreenShotManager_1 = require("../../../ScreenShot/ScreenShotManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    KurotatoUtil_1 = require("../../KurotatoUtil"),
    KurotatoLevelSelectView_1 = require("../KurotatoLevelSelect/KurotatoLevelSelectView"),
    KurotatoSettleRightPanel_1 = require("./KurotatoSettleRightPanel");
class KurotatoSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.JAu = new KurotatoSettleRightPanel_1.KurotatoSettleRightPanel, this.O_p = new ButtonItem_1.ButtonItem, this.F_p = new ButtonItem_1.ButtonItem, this.N_p = new ButtonItem_1.ButtonItem, this.R0m = void 0, this.V_p = void 0, this.H_p = !1, this.T_p = 0, this.E$p = 0, this.f$a = "", this.Sai = 0, this.bB0 = !1, this.OWe = () => new AttributeItem, this.t1o = () => new SkillItem, this.j_p = () => {
            this.b_c()
        }, this.PB0 = () => {
            this.OWt()
        }, this.$_p = () => {
            this.H_p = !this.H_p, this.W_p()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIGridLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UITexture],
            [17, UE.UIText],
            [18, UE.UIText],
            [19, UE.UIText],
            [20, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.j_p],
            [4, this.$_p]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFirstShare, this.PB0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFirstShare, this.PB0)
    }
    async OnBeforeStartAsync() {
        this.iZa(), await Promise.all([this.K_p(), this.Q_p(), this.X_p(), this.Y_p()])
    }
    iZa() {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData(),
            e = 0 < (e?.UnlockRoles?.length ?? 0) || 0 < (e?.UnlockWeapons?.length ?? 0) || 0 < (e?.UnlockItems?.length ?? 0),
            e = (this.T_p = e ? 0 : 1, ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId()),
            t = (this.E$p = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()?.GetNextLevelId(e) ?? 0, this.f$a = TimeUtil_1.TimeUtil.DateFormat2(new Date(TimeUtil_1.TimeUtil.GetServerTimeStamp())), ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig()),
            t = (this.Sai = t.ShareId, ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()?.GetKurotatoLevelData(e));
        this.bB0 = t?.IsEndless ?? !1
    }
    async K_p() {
        await this.JAu.CreateThenShowByActorAsync(this.GetItem(10).GetOwner(), this.T_p)
    }
    async Q_p() {
        await this.O_p.CreateThenShowByActorAsync(this.GetItem(12).GetOwner()), this.O_p.SetFunction(() => {
            this.T_p = 1, this.JAu.SetPageState(1), this.cGu()
        })
    }
    async X_p() {
        await this.F_p.CreateThenShowByActorAsync(this.GetItem(13).GetOwner()), this.F_p.SetFunction(() => {
            ControllerHolder_1.ControllerHolder.KurotatoController.LeaveInstanceDungeon()
        })
    }
    async Y_p() {
        await this.N_p.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()), this.N_p.SetFunction(() => {
            var e, t;
            ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.IsPass && 0 !== this.E$p ? (e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()?.GetKurotatoLevelData(this.E$p)) && ((t = new KurotatoLevelSelectView_1.KurotatoLevelSelectViewData).LevelMode = e.LevelGroup, t.LevelId = this.E$p, UiManager_1.UiManager.OpenView("KurotatoLevelSelectView", t)) : ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoReChallenge(!1)
        })
    }
    OnStart() {
        this.sdC(), this.z_p(), this.U5t(), this.CdC(), this.J_p(), this.W_p(), this.cGu(), this.OWt()
    }
    sdC() {
        this.R0m = new GenericLayout_1.GenericLayout(this.GetGridLayout(5), this.OWe)
    }
    z_p() {
        this.V_p = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8), this.t1o)
    }
    CdC() {
        const i = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.PropertyMap;
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(e => 1 === e.RoleType).map(e => {
            var t = i ? i.get(e.Id) : void 0;
            return {
                AttrId: e.Id,
                Value: t ?? ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(e.Id),
                IsRecommend: !1
            }
        });
        this.R0m.RefreshByData(e)
    }
    J_p() {
        const t = ConfigManager_1.ConfigManager.KurotatoConfig;
        var e = ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e),
            i = KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(e.InitItemIds.flatMap(e => t.GetItemConfigByItemId(e)?.Effect ?? [])),
            e = e.InitItemIds.flatMap(e => {
                e = t.GetItemConfigByItemId(e);
                return e ? [KurotatoUtil_1.KurotatoUtil.GetCardDesc(e.Desc, e.DescParams)] : []
            }),
            i = [...i.map(e => e.Text), ...e];
        this.V_p.RefreshByData(i)
    }
    U5t() {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e),
            e = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(e),
            e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.GetRoleSkinId());
        const i = this.GetSpine(0);
        var r = i.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()),
            a = e.SpineParam;
        r.SetAnchorOffsetX(a[0]), r.SetAnchorOffsetY(a[1]), r.SetUIItemScale(new UE.Vector(a[2], a[2], a[2])), this.SetSpineAssetByPath(e.FormationSpineAtlas, e.FormationSpineSkeletonData, i).then(() => {
            i.SetAnimation(0, "idle", !0)
        }), this.GetText(2).ShowTextNew(t.Name), this.GetText(3).SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Kurotato_Lv") + ModelManager_1.ModelManager.KurotatoModel.BattleData.GetRoleLevel().toString())
    }
    W_p() {
        this.R0m?.SetActive(!this.H_p), this.GetItem(7).SetUIActive(this.H_p)
    }
    cGu() {
        this.O_p.GetRootItem().SetUIActive(0 === this.T_p), this.F_p.GetRootItem().SetUIActive(1 === this.T_p), this.N_p.GetRootItem().SetUIActive(1 === this.T_p && 0 !== this.E$p), ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.IsPass && 0 !== this.E$p ? this.N_p.SetLocalTextNew("PrefabTextItem_2819293743_Text") : this.N_p.SetLocalTextNew("Kurotato_finishbutton_back")
    }
    OWt() {
        var e = ControllerHolder_1.ControllerHolder.ChannelController.CouldShare() && 0 < this.Sai,
            e = this.bB0 && e,
            t = e && ModelManager_1.ModelManager.ChannelModel.CouldGetShareReward(this.Sai);
        this.GetButton(1)?.RootUIComp.SetUIActive(e), this.GetItem(20)?.SetUIActive(t), this.GetItem(15).SetUIActive(!1), this.GetText(17)?.SetUIActive(!1), this.GetText(18)?.SetUIActive(!1), this.GetText(19)?.SetUIActive(!1)
    }
    TJu(e) {
        var t = this.bB0 && 0 < this.Sai && ModelManager_1.ModelManager.ChannelModel.CouldGetShareReward(this.Sai);
        this.GetItem(15)?.SetUIActive(!e), this.GetButton(1)?.RootUIComp.SetUIActive(e && 0 < this.Sai), this.GetItem(20)?.SetUIActive(e && t), this.GetButton(4)?.RootUIComp.SetUIActive(e), this.GetItem(11)?.SetUIActive(e)
    }
    b_c() {
        var e = new UiAsyncTask_1.UiAsyncTask("OpenShareView", async () => {
            await this.L_c()
        });
        this.RunAsyncTask(e)
    }
    async L_c() {
        this.TJu(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try {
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
                ShareId: this.Sai
            };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", e)
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Kurotato", 71, "打开分享界面异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "打开分享界面异常", ["error", e])
        } finally {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0), this.TJu(!0)
        }
    }
    async c2a() {
        return new Promise(e => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                e()
            })
        })
    }
}
exports.KurotatoSettleView = KurotatoSettleView;
class AttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e, t, i) {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(e.AttrId);
        this.SetTextureByPath(r.Icon, this.GetTexture(0)), this.GetText(1).ShowTextNew(r.ShowName), this.GetText(2).SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(e.AttrId, e.Value))
    }
}
class SkillItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        var e = {
            UiText: this.GetText(0),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    Refresh(e, t, i) {
        this.GetText(0).SetText(e)
    }
}
//# sourceMappingURL=KurotatoSettleView.js.map