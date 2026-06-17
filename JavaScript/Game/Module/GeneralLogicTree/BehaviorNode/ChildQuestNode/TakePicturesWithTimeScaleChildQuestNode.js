"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TakePicturesWithTimeScaleChildQuestNode = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
TickBehaviorNode_1 = require("./TickBehaviorNode");
POST_EFFECT_PATH = "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Post_ForTimeStop_White.DA_Fx_Group_Post_ForTimeStop_White";
SCREEN_EFFECT_PATH = "/Game/Aki/Effect/DataAsset/ScreenDA/SD_Fight/Bigworld/DA_Fx_Screen_ForTimeStop_White.DA_Fx_Screen_ForTimeStop_White";
class TakePicturesWithTimeScaleChildQuestNode extends TickBehaviorNode_1.TickBehaviorNode
{

    constructor()
    {

        super(...arguments);
        this.TipType = void 0;
        this.PhotographCondition = void 0;
        this.CameraCondition = void 0;
        this.i6d = !1;
        this.YQd = !1;
        this.FBm = !1;
        this.q6d = 0;
        this.Lod = 0;
        this.XQd = !1;
        this.fOd = ["Bip001Head", "Bip001Spine2", "Bip001LFoot", "Bip001RFoot"];
        this.PPd = () =>
        {

            this.SubmitNode()
        };
        this.F6d = (e, t) =>
        {

            5 === e && this.zQd()
        };
        this.FQe = e =>
        {

            "FightPhotographView" === e && (this.XQd = !0; this.G6d())
        };
        this.$Ge = e =>
        {

            "FightPhotographView" === e && (this.XQd = !1; this.FBm = !0)
        }
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {

        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.TakePicturesWithTimeScale && (this.TipType = e.ViewFinderTip; this.PhotographCondition = e.PhotographCondition, 0 !== e.CameraCondition.Condition.Conditions.length && (this.CameraCondition = e.CameraCondition); this.YQd = !1; this.q6d = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, POST_EFFECT_PATH, "TackPictureQuest_effect", void 0, 3, void 0; this.F6d, void 0, !0), !0)
    }
    AddEventsOnChildQuestStart()
    {

        super.AddEventsOnChildQuestStart(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyBtFightPhotoTaskFinish; this.PPd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    RemoveEventsOnChildQuestEnd()
    {

        super.RemoveEventsOnChildQuestEnd(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyBtFightPhotoTaskFinish; this.PPd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    OnTick(e)
    {

        ControllerHolder_1.ControllerHolder.PhotographController.CheckIfInFightPhotographCamera() ? this.i6d && (this.i6d = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNeedShowFightPhotoFocus, !1)) : 0 !== this.TipType && (this.CheckRoleInCamera() && this.CheckPhotographCondition() ? !this.FBm && this.i6d || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNeedShowFightPhotoFocus, !0); this.r6d(!0); this.i6d = !0; this.FBm = !1; 2 === this.TipType && (ModelManager_1.ModelManager.PhotographModel.SetPhotographTimeDilation(ModelManager_1.ModelManager.BattleUiModel.TimeDilationSkillRatio); this.YQd = !0; this.G6d())) : (this.FBm || this.i6d) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNeedShowFightPhotoFocus, !1); this.r6d(!1); this.i6d = !1; this.FBm = !1; 2 === this.TipType) && (ModelManager_1.ModelManager.PhotographModel.SetPhotographTimeDilation(1), AudioSystem_1.AudioSystem.SetState("game_sys_fightphoto", "none"); this.YQd = !1; this.G6d()))
    }
    r6d(e)
    {

        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(60);
        t && (e ? t.ShowHighlightExploreSkill(1029, -1, !1, "系统.活动.拍照活动.时停技能高亮") : t.HideHighlightExploreSkill())
    }
    GetTargetRoleId()
    {

        if (this.PhotographCondition)
        {

            var e = this.PhotographCondition.Target;
            if (0 === e.Type) return e.RoleId
        }
    }
    CheckIsTargetRole()
    {

        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (!e) return !1;
        var e = e.GetComponent(0);
        if (!e) return !1;
        let t = e.GetRoleId();
        return t > RoleDefine_1.ROBOT_DATA_MIN_ID && (e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(t); t = e.ParentId);
        t === this.GetTargetRoleId()
    }
    CheckRoleInCamera()
    {

        if (this.CheckIsTargetRole())
        {

            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            if (e)
            {

                const s = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(e)?.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                if (s)
                {

                    const r = Global_1.Global.CharacterController;
                    var t;
                    i = e =>
                    {

                        var t;
                        e = s.D_GetSocketLocation(new UE.FName(e));
                        i = (0, puerts_1.$ref)(void 0);
                        return !!UE.GameplayStatics.D_ProjectWorldToScreen(r, e, i) && (e = (0, puerts_1.$unref)(i); i = (0, puerts_1.$ref)(0); t = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController?.GetViewportSize(i, t), 0 < e.X) && e.X < (0, puerts_1.$unref)(i) && 0 < e.Y && e.Y < (0, puerts_1.$unref)(t)
                    };
                    e = this.PhotographCondition.Target;
                    if (0 === e.Type)
                    {

                        if (0 === e.OnCameraCheckType) return e = i("Bip001Head");
                        t = i("Bip001Spine2"), !(!e || !t) && (e = i("Bip001LFoot"); t = i("Bip001RFoot"), e || t);
                        for (const o of this.fOd)
                            if (i(o)) return !0
                    }
                }
            }
        }
        return !1
    }
    CheckPhotographCondition()
    {

        var e;
        return !!this.CheckIsTargetRole() && !(!(e = this.PhotographCondition?.Target) || 0 !== e.Type) && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e.CommonCondition, void 0)
    }
    CheckCameraCondition()
    {

        return ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(this.CameraCondition?.Condition, void 0)
    }
    G6d()
    {

        this.zQd();
        this.V6d()
    }
    zQd()
    {

        EffectSystem_1.EffectSystem.IsValid(this.q6d) && (this.YQd && !this.XQd ? (EffectSystem_1.EffectSystem.ReplayEffect(this.q6d, "[TackPictureQuest.ReplayEffect]"), EffectSystem_1.EffectSystem.SetEffectHidden(this.q6d, !1)) : EffectSystem_1.EffectSystem.SetEffectHidden(this.q6d, !0))
    }
    V6d()
    {

        this.Lod && ModelManager_1.ModelManager.ScreenEffectModel?.EndScreenEffect(this.Lod);
        this.YQd && !this.XQd && (this.Lod = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(SCREEN_EFFECT_PATH))
    }
    OnEnd(e)
    {

        this.YQd && ModelManager_1.ModelManager.PhotographModel.SetPhotographTimeDilation(1);
        this.r6d(!1);
        this.YQd = !1;
        this.q6d && (EffectSystem_1.EffectSystem.StopEffectById(this.q6d, "[TackPictureQuest]OnEnd", !0); this.q6d = 0);
        this.Lod && (ModelManager_1.ModelManager.ScreenEffectModel?.EndScreenEffect(this.Lod); this.Lod = 0), super.OnEnd(e)
    }
}
exports.TakePicturesWithTimeScaleChildQuestNode = TakePicturesWithTimeScaleChildQuestNode;
//# sourceMappingURL=TakePicturesWithTimeScaleChildQuestNode.js.map
