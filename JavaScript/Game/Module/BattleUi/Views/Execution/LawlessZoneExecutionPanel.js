"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LawlessZoneExecutionPanel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleBreakWeaknessComponent_1 = require("../../../../NewWorld/Character/Role/Component/RoleBreakWeaknessComponent");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
HudUnitUtils_1 = require("../../../HudUnit/Utils/HudUnitUtils");
ExecutionPanelBase_1 = require("./ExecutionPanelBase");
hitCaseSocket = new UE.FName("HitCase");
CLOSE_ANIM_TIME = 300;
childType = 17;
class LawlessZoneExecutionPanel extends ExecutionPanelBase_1.ExecutionPanelBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.jma = new Vector2D_1.Vector2D;
        this.Wvf = void 0;
        this.kPy = 0;
        this.Qvf = void 0;
        this.Qtt = void 0;
        this._at = void 0;
        this.uat = void 0;
        this.cat = void 0;
        this.Xvf = void 0;
        this.mat = !0;
        this.uxn = !1;
        this.Mit = void 0;
        this.Yvf = 0;
        this.Bit = !1;
        this.Htf = !1;
        this.czf = void 0;
        this.brg = void 0;
        this.zvf = !1;
        this.Lti = !1;
        this.GXe = void 0;
        this.WHg = 0;
        this.GPy = !1;
        this.dat = () =>
        {
            this._at = void 0;
            this.uat.SetResult();
            this.uat = void 0
        };
        this.bMe = (t, i) =>
        {
            1 === i && this.Cat()
        };
        this._Cu = () =>
        {
            this.Cat()
        };
        this.gat = () =>
        {
            this.mat = this.cat.GetChildVisible(childType);
            this.Lri()
        };
        this.zpe = () =>
        {
            this.fat()
        };
        this.Jvf = () =>
        {
            this.GXe = void 0;
            this.zvf !== this.Lti && (this.zvf = this.Lti; this.zvf ? (this.Show(); this._at && (TimerSystem_1.TimerSystem.Remove(this._at); this._at = void 0; this.uat.SetResult(); this.uat = void 0)) : this.Hide())
        }
    }
    Init(t)
    {
        this.cat = ModelManager_1.ModelManager.BattleUiModel.ChildViewData;
        this.mat = this.cat.GetChildVisible(childType);
        this.Xvf = ConfigManager_1.ConfigManager.SkillButtonConfig.GetBehaviorCommonButtonConfig(RoleBreakWeaknessComponent_1.BREAK_WEAKNESS_BUTTON_CONFIG_ID);
        this.WHg = CommonParamById_1.configCommonParamById.GetFloatConfig("WeaknessInteractionShowDelay");
        this.Initialize(t)
    }
    async Initialize(t)
    {
        await this.CreateByResourceIdAsync("UiItem_FightSkillDeathBossB", t);
        this.Lri()
    }
    OnRegisterComponent()
    {
        Info_1.Info.IsInTouch() ? (this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture]]; this.BtnBindInfo = [[0;
this._Cu]]) : this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        Info_1.Info.IsInTouch() || await this.ttf();
        this.Ore()
    }
    async ttf()
    {
        var t = new InputMultiKeyItem_1.InputMultiKeyItem;
        i = this.GetItem(0).GetOwner();
        i = (await t.CreateByActorAsync(i); this.Qtt = t,
        {
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.通用交互
        });
        return this.Qtt.RefreshByActionOrAxis(i);
        this.Qtt.SetActive(!0), !0
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), Info_1.Info.IsInTouch() ? this.Qvf = this.GetTexture(1) : this.Qvf = this.GetTexture(2)
    }
    OnAfterShow()
    {
        this.SPe?.StopPlayingSequence();
        this.SPe?.PlayLevelSequenceByName("Start");
        this.uxn = !1;
        this.Kbe()
    }
    OnAfterHide()
    {
        this.czf = void 0
    }
    Kbe()
    {
        var t;
        this.Qvf && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (t = t.Entity.GetComponent(0).GetRoleConfig()?.WeaponType ?? 1; t = this.Xvf.SkillIcons[t - 1]; this.Irt(t))
    }
    Irt(i)
    {
        StringUtils_1.StringUtils.IsEmpty(i) || this.Mit !== i && (0 !== this.Yvf && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Yvf); this.Bit = !0; this.Mit = i; this.Yvf = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Texture; t =>
        {
            this.Bit = !1;
            this.Qvf && this.Mit === i ? t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载成功", ["", i]); this.Qvf.SetTexture(t); this.Qvf.SetUIActive(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成，但是资源为空", ["", i]); this.Qvf.SetUIActive(!1)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成, 但是已过期", ["", i])
        }, 103); this.Mit = i; this.Bit) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载中，隐藏图片", ["", i]); this.Qvf.SetUIActive(!1))
    }
    async OnBeforeHideAsync()
    {
        this.SPe?.StopPlayingSequence();
        this.uat && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "重复调用隐藏"); this.uat.SetResult());
        this.uat = new CustomPromise_1.CustomPromise;
        this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), Info_1.Info.IsInTouch() ? this.uxn ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName("Fail") : this.uxn ? this.SPe?.PlayLevelSequenceByName("Pre") : this.SPe?.PlayLevelSequenceByName("Close"), await this.uat.Promise
    }
    OnBeforeDestroy()
    {
        this.Wvf && this.fat();
        this._at && (TimerSystem_1.TimerSystem.Remove(this._at); this._at = void 0; this.uat.SetResult(); this.uat = void 0);
        this.Qvf = void 0;
        this.czf = void 0;
        this.kre();
        this.Zvf();
        this.Rrg(!0)
    }
    Ore()
    {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.通用交互; this.bMe);
        this.cat.AddCallback(childType; this.gat)
    }
    kre()
    {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.通用交互; this.bMe);
        this.cat.RemoveCallback(childType; this.gat)
    }
    Cat()
    {
        var t;
        this.Wvf?.Valid ? (t = this.Wvf.Entity.GetComponent(136))?.IsPawnInteractive() && (t.InteractPawn(); this.uxn = !0) : this.fat()
    }
    ShowByEntity(t, i)
    {
        this.Wvf?.Id !== t && ((t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t)) ? (this.m$e(); this.Wvf = t; this._o(); this.Kbe()) : this.fat())
    }
    HideByEntity(t)
    {
        this.Wvf?.Id === t && this.fat()
    }
    ChangeRole()
    {
        this.Wvf && (this.rhv(); this.Kbe())
    }
    rhv()
    {
        ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Valid ? this.c$e() : this.Lri()
    }
    _o()
    {
        this.rhv();
        this.Rrg(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !1, !0);
        this.Lri()
    }
    fat()
    {
        this.m$e();
        this.Wvf?.Valid && (this.czf = this.Wvf);
        this.Wvf = void 0;
        this.Lri();
        this.Lrg(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!1)
    }
    c$e()
    {
        !this.Wvf || EventSystem_1.EventSystem.HasWithTarget(this.Wvf, EventDefine_1.EEventName.RemoveEntity; this.zpe) || EventSystem_1.EventSystem.AddWithTarget(this.Wvf, EventDefine_1.EEventName.RemoveEntity; this.zpe)
    }
    m$e()
    {
        this.Wvf && EventSystem_1.EventSystem.RemoveWithTarget(this.Wvf, EventDefine_1.EEventName.RemoveEntity; this.zpe)
    }
    Tick(t)
    {
        if (!Info_1.Info.IsInTouch())
        {
            if (!this.IsShowOrShowing && !this.IsHiding) return this.dXf() && this.mat ? (this.Woi(), void(this.Htf && this.ehr(!0))) : void 0;
            this.Woi(), !this.Htf && this.Lti && this.ehr(!1)
        }
    }
    Woi()
    {
        var t;
        this.RootItem && (this.Wvf?.Valid || this.czf?.Valid) && (t = this.Koi()) && (this.Htf = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(t; this.jma); this.Htf) && this.RootItem.SetAnchorOffset(this.jma.ToUeVector2D(!0))
    }
    Koi()
    {
        var t = this.Wvf || this.czf;
        if (t)
        {
            t = t.Entity.GetComponent(1).Owner;
            if (t instanceof TsBaseCharacter_1.default) return t.Mesh.D_GetSocketLocation(hitCaseSocket)
        }
    }
    Lri()
    {
        this.qPy();
        this.dXf() && this.mat && (Info_1.Info.IsInTouch() ? this.Htf = !0 : this.Woi(); this.Htf) ? this.ehr(!0) : this.ehr(!1)
    }
    ehr(t)
    {
        this.Lti = t;
        this.Lti === this.zvf ? this.Zvf() : this.tyf()
    }
    tyf()
    {
        this.GXe || (this.GXe = TimerSystem_1.TimerSystem.Next(this.Jvf))
    }
    Zvf()
    {
        this.GXe && (TimerSystem_1.TimerSystem.Remove(this.GXe); this.GXe = void 0)
    }
    dXf()
    {
        return this.GPy
    }
    qPy()
    {
        var t = !0 === this.Wvf?.Valid;
        i = this.Wvf?.Id ?? 0;
        t === this.GPy && this.kPy === i || (this.GPy = t; this.kPy = i)
    }
    Lrg()
    {
        this.Rrg();
        this.brg = TimerSystem_1.TimerSystem.Delay(() =>
        {
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0);
            this.brg = void 0
        }; this.WHg)
    }
    Rrg(t = !1)
    {
        this.brg && (TimerSystem_1.TimerSystem.Remove(this.brg); this.brg = void 0, t) && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0)
    }
}
exports.LawlessZoneExecutionPanel = LawlessZoneExecutionPanel;
//# sourceMappingURL=LawlessZoneExecutionPanel.js.map
