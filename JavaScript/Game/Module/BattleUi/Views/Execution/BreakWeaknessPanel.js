"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BreakWeaknessPanel = void 0;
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
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
HudUnitUtils_1 = require("../../../HudUnit/Utils/HudUnitUtils");
hitCaseSocket = new UE.FName("HitCase");
CLOSE_ANIM_TIME = 300;
childType = 17;
ultimateTag = 1733479717;
qteTag = 1674960297;
class BreakWeaknessPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.jma = new Vector2D_1.Vector2D;
        this.Wvf = void 0;
        this.Hty = 0;
        this.rdg = void 0;
        this.Xte = void 0;
        this.tRr = void 0;
        this.ldt = [];
        this.Nov = !1;
        this.Qvf = void 0;
        this.Qtt = void 0;
        this._at = void 0;
        this.uat = void 0;
        this.cat = void 0;
        this.mat = !0;
        this.Kvf = !0;
        this.Vov = !0;
        this.Xvf = void 0;
        this.uxn = !1;
        this.Mit = void 0;
        this.Yvf = 0;
        this.Bit = !1;
        this.Htf = !1;
        this.czf = void 0;
        this.yCg = void 0;
        this.brg = void 0;
        this.WHg = 0;
        this.ddg = 0;
        this.kk1 = 0;
        this.mdg = 0;
        this.jty = !1;
        this.dat = () =>
        {
            this._at = void 0;
            this.uat.SetResult();
            this.uat = void 0
        };
        this.bMe = (i, t) =>
        {
            1 === t && this.Cat()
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
        this.Sri = (i, t) =>
        {
            if (t) this.yRl(!1);
            else
            {
                for (const s of this.Xvf.DisableTags)
                    if (this.Xte.HasTag(s)) return void this.yRl(!1);
                this.yRl(!0)
            }
        };
        this.Jrt = (i, t) =>
        {
            if (t) this.Kvf = !1;
            else
            {
                for (const s of this.Xvf.HiddenTags)
                    if (this.Xte.HasTag(s)) return this.Kvf = !1, void this.Lri();
                this.Kvf = !0
            }
            this.Lri()
        };
        this.Hov = (i, t) =>
        {
            this.jov()
        };
        this.NWs = i =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱 到达AnimBreakPoint，重新刷新破弱按钮是否显示");
            this.jov()
        };
        this.zvf = !1;
        this.Lti = !1;
        this.GXe = void 0;
        this.Jvf = () =>
        {
            this.GXe = void 0;
            this.zvf !== this.Lti && (this.zvf = this.Lti; this.zvf ? (this.Show(); this._at && (TimerSystem_1.TimerSystem.Remove(this._at); this._at = void 0; this.uat.SetResult(); this.uat = void 0)) : this.Hide())
        };
        this.j3 = void 0;
        this.FGf = !1;
        this.q7e = () =>
        {
            var i = this.FGf;
            this.NGf(), i !== this.FGf && this.Lri()
        }
    }
    Init(i, t)
    {
        this.zvf = !1;
        this.Lti = !1;
        this.cat = ModelManager_1.ModelManager.BattleUiModel.ChildViewData;
        this.mat = this.cat.GetChildVisible(childType);
        this.Xvf = ConfigManager_1.ConfigManager.SkillButtonConfig.GetBehaviorCommonButtonConfig(RoleBreakWeaknessComponent_1.BREAK_WEAKNESS_BUTTON_CONFIG_ID);
        this.WHg = CommonParamById_1.configCommonParamById.GetFloatConfig("WeaknessInteractionShowDelay");
        var s = CommonParamById_1.configCommonParamById.GetIntArrayConfig("WeaknessDistanceLimit");
        this.ddg = s?.[0] ?? 0;
        this.kk1 = s?.[1] ?? 0;
        this.mdg = s?.[2] ?? 0;
        this.Initialize(i, t)
    }
    async Initialize(i, t)
    {
        t ? await this.CreateByActorAsync(t.GetOwner()) : await this.CreateByResourceIdAsync("UiItem_FightSkillDeathBoss", i, !0);
        this.Lri()
    }
    OnRegisterComponent()
    {
        Info_1.Info.IsInTouch() ? (this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture]]; this.BtnBindInfo = [[0;
this._Cu]]) : this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        Info_1.Info.IsInTouch() || await this.ttf();
        this.Ore()
    }
    async ttf()
    {
        var i = new InputMultiKeyItem_1.InputMultiKeyItem;
        t = this.GetItem(0).GetOwner();
        t = (await i.CreateByActorAsync(t); this.Qtt = i,
        {
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.通用交互
        });
        return this.Qtt.RefreshByActionOrAxis(t);
        this.Qtt.SetActive(!0), !0
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.Qvf = this.GetTexture(1);
        this.Xte && this.Sri(0, !1)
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
        this.czf = void 0;
        this.yCg = void 0
    }
    Kbe()
    {
        var i;
        this.Qvf && (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (i = i.Entity.GetComponent(0).GetRoleConfig()?.WeaponType ?? 1; i = this.Xvf.SkillIcons[i - 1]; this.Irt(i))
    }
    Irt(t)
    {
        StringUtils_1.StringUtils.IsEmpty(t) || this.Mit !== t && (0 !== this.Yvf && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Yvf); this.Bit = !0; this.Mit = t; this.Yvf = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture; i =>
        {
            this.Bit = !1;
            this.Qvf && this.Mit === t ? i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载成功", ["", t]); this.Qvf.SetTexture(i); this.Qvf.SetUIActive(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成，但是资源为空", ["", t]); this.Qvf.SetUIActive(!1)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成, 但是已过期", ["", t])
        }, 103); this.Mit = t; this.Bit) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载中，隐藏图片", ["", t]); this.Qvf.SetUIActive(!1))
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
        var i;
        this.Wvf?.Valid ? (this.NGf(); this.FGf ? (this.$ty(); this.dXf() ? (i = this.Wvf.Entity.GetComponent(133))?.IsPawnInteractive() && (i.InteractPawn(); this.uxn = !0) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱按钮不可见，不执行破弱", ["ChildVisible";
this.mat], ["TagVisible";
this.Kvf], ["SkillAnimVisible";
this.Vov])) : this.Lri()) : this.fat()
    }
    ShowByEntity(i, t)
    {
        this.Wvf?.Id !== i && ((i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i)) ? (this.m$e(); this.Wvf = i; this.rdg = this.Wvf.Entity.GetComponent(97); this._o(); this.Kbe()) : this.fat())
    }
    HideByEntity(i)
    {
        this.Wvf?.Id === i && this.fat()
    }
    ChangeRole()
    {
        this.Wvf && (this.FYe(); this.$ov(); this.Wov(); this.Kbe())
    }
    Wov()
    {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        i?.Valid ? (this.Xte = i.Entity.GetComponent(222); this.tRr = i.Entity.GetComponent(44); this.c$e(); this.Sri(0, !1); this.Jrt(0, !1); this.Hov(0, !1)) : (this.Xte = void 0; this.tRr = void 0; this.Lri())
    }
    _o()
    {
        this.NGf();
        this.Wov();
        this.kot();
        this.Rrg(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !1, !0)
    }
    fat()
    {
        var i;
        this.m$e();
        this.xHe();
        this.Wvf?.Valid && (this.czf = this.Wvf; i = this.rdg?.TargetSocket; this.yCg = i ? new UE.FName(i) : hitCaseSocket);
        this.Wvf = void 0;
        this.rdg = void 0;
        this.Xte = void 0;
        this.tRr = void 0;
        this.FGf = !1;
        this.Lri();
        this.Lrg(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!1)
    }
    c$e()
    {
        if (this.Wvf)
        {
            EventSystem_1.EventSystem.HasWithTarget(this.Wvf, EventDefine_1.EEventName.RemoveEntity; this.zpe) || EventSystem_1.EventSystem.AddWithTarget(this.Wvf, EventDefine_1.EEventName.RemoveEntity; this.zpe);
            for (const i of this.Xvf.DisableTags) this.eyf(i; this.Sri);
            for (const t of this.Xvf.HiddenTags) this.eyf(t; this.Jrt);
            this.eyf(ultimateTag; this.Hov);
            this.eyf(qteTag; this.Hov)
        }
    }
    m$e()
    {
        this.FYe();
        this.$ov();
        this.Vov = !0;
        this.Wvf && EventSystem_1.EventSystem.RemoveWithTarget(this.Wvf, EventDefine_1.EEventName.RemoveEntity; this.zpe)
    }
    jov()
    {
        this.Xte && (this.Xte.HasTag(ultimateTag) || this.Xte.HasTag(qteTag) ? (this.Vov = this.tRr?.IsMainSkillReadyEnd ?? !0; this.Lri(); this.Vov || this.Kov()) : (this.$ov(); this.Vov = !0; this.Lri()), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 17, "破弱 刷新SkillAnimVisible", ["";
this.Vov])
    }
    Kov()
    {
        this.Nov || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharAnimBreakPoint; this.NWs); this.Nov = !0)
    }
    $ov()
    {
        this.Nov && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharAnimBreakPoint; this.NWs); this.Nov = !1)
    }
    yRl(i)
    {
        this.RootItem && (i ? this.RootItem.SetAlpha(1) : this.RootItem.SetAlpha(.5))
    }
    eyf(i, t)
    {
        var s = this.Xte;
        s && (s = s.ListenForTagAddOrRemove(i, t); this.ldt.push(s))
    }
    FYe()
    {
        if (this.ldt)
        {
            for (const i of this.ldt) i.EndTask();
            this.ldt.length = 0
        }
    }
    Tick(i)
    {
        if (!Info_1.Info.IsInTouch())
        {
            if (!this.IsShowOrShowing && !this.IsHiding) return this.dXf() && this.mat ? (this.Woi(), void(this.Htf && this.ehr(!0))) : void 0;
            this.Woi(), !this.Htf && this.Lti && this.ehr(!1)
        }
    }
    Woi()
    {
        var i;
        this.RootItem && (this.Wvf?.Valid || this.czf?.Valid) && (i = this.Koi()) && (this.Htf = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(i; this.jma); this.Htf) && this.RootItem.SetAnchorOffset(this.jma.ToUeVector2D(!0))
    }
    Koi()
    {
        var i = this.Wvf || this.czf;
        if (i)
        {
            var t;
            i = i.Entity.GetComponent(1).Owner;
            if (i instanceof TsBaseCharacter_1.default) return i = i.Mesh;
            t = (t = this.rdg?.TargetSocket) ? new UE.FName(t) : this.yCg ?? hitCaseSocket, i.D_GetSocketLocation(t)
        }
    }
    Lri()
    {
        this.$ty();
        this.dXf() && this.mat && (Info_1.Info.IsInTouch() ? this.Htf = !0 : this.Woi(); this.Htf) ? this.ehr(!0) : this.ehr(!1)
    }
    ehr(i)
    {
        this.Lti = i;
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
    kot()
    {
        this.j3 || (this.j3 = TimerSystem_1.TimerSystem.Forever(this.q7e, 200))
    }
    xHe()
    {
        this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3); this.j3 = void 0)
    }
    NGf()
    {
        var i, t, s;
        this.Wvf?.Valid && this.rdg && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (t = t.Entity.GetComponent(1).ActorLocationProxy; s = this.Koi()) ? (i = t.Z - s.Z) < -this.kk1 || i > this.mdg ? (this.FGf = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱Z轴高度超出范围，不显示破弱按钮", ["z", i])) : (i = t.X - s.X; t = t.Y - s.Y, (s = this.ddg) * s < (s = i * i + t * t) ? (this.FGf = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱XY距离超出范围，不显示破弱按钮", ["distance", Math.sqrt(s)])) : this.FGf = !0) : this.FGf = !1
    }
    dXf()
    {
        return this.jty
    }
    tmy()
    {
        return this.cat.GetVisibleByReason(childType, 2)
    }
    $ty()
    {
        var i = this.FGf && this.tmy() && this.Kvf && this.Vov;
        t = this.Wvf?.Id ?? 0;
        i === this.jty && this.Hty === t || (this.jty = i; this.Hty = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BreakWeaknessPanelLogicVisibleChange, i, t))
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
    Rrg(i = !1)
    {
        this.brg && (TimerSystem_1.TimerSystem.Remove(this.brg); this.brg = void 0, i) && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0)
    }
}
exports.BreakWeaknessPanel = BreakWeaknessPanel;
//# sourceMappingURL=BreakWeaknessPanel.js.map
