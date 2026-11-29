"use strict";
var CharacterDivingComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var n;
    r = arguments.length;
    h = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, o);
    else
        for (var s = t.length - 1; 0 <= s; s--)(n = t[s]) && (h = (r < 3 ? n(h) : 3 < r ? n(e, i, h) : n(e, i)) || h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterDivingComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
CharacterSwimComponent_1 = require("./CharacterSwimComponent");
CustomMovementDefine_1 = require("./Move/CustomMovementDefine");
MIN_DIVING_WATER_DEPTH = 500;
EXIT_DIVING_WATER_DEPTH_RATIO = 1.2;
AUTO_ENTER_DIVING_IMMERSION_RATIO = 1.5;
WATER_DEPTH_DETECT_RATIO = 3;
ENTER_DIVING_DIVE_DOWN_TIME = 1e3;
let CharacterDivingComponent = CharacterDivingComponent_1 = class CharacterDivingComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComponent = void 0;
        this.InputComponent = void 0;
        this.SwimComponent = void 0;
        this.WNM = void 0;
        this.KNM = 0;
        this.QNM = (t, e) =>
        {
            e || this.IsOwnMode() && this.ExitDiving()
        }
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.MoveComponent = this.Entity.CheckGetComponent(197);
        this.InputComponent = this.Entity.CheckGetComponent(71);
        this.SwimComponent = this.Entity.CheckGetComponent(86);
        this.WNM = this.MoveComponent?.CharacterMovement?.KuroRegisterCustomMovementExtension(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_DIVING, UE.KuroCustomMovementDiving.StaticClass(), !1);
        this.WNM.bDebugLog = !0;
        this.WNM.bDebugDraw = !0;
        this.WNM.bIgnoreRootMotion = !0;
        this.Entity.GetComponent(229)?.AddTagAddOrRemoveListener(-1655034171; this.QNM), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 初始化成功"), !0
    }
    OnEnd()
    {
        return this.Entity.GetComponent(229)?.RemoveTagAddOrRemoveListener(-1655034171; this.QNM);
        this.ActorComp = void 0;
        this.MoveComponent = void 0;
        this.InputComponent = void 0, !(this.SwimComponent = void 0)
    }
    OnActivate()
    {
        var t;
        e = this.Entity.GetComponent(200);
        e && this.WNM && ((t = this.ilS()) ? e.RegisterConfig(this.WNM.DivingConfigHelper; this.WNM, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "[CharacterDivingComponent] CustomMovmentDataTable 无效，跳过配置注册"))
    }
    ilS()
    {
        var t = this.MoveComponent?.DefaultMovementDataReadonly?.CustomMovementDTMap.Get(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_DIVING);
        if (void 0 !== t) return t.ToAssetPathName()
    }
    TryEnterDiving(t = !0)
    {
        var e = this.Entity.GetComponent(229);
        e?.HasTag(-1580467527) || e?.HasTag(-1655034171) && this.XNM() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 进入潜水"), t && (this.KNM = ENTER_DIVING_DIVE_DOWN_TIME); this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_DIVING,
            Context: "[CharacterDivingComponent.TryEnterDiving]"
        }))
    }
    XNM()
    {
        var t = this.SwimComponent?.DetectWaterToGroundHeight(WATER_DEPTH_DETECT_RATIO, !1) ?? CharacterSwimComponent_1.DETECT_FAILED;
        return t < 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 水深探测失败，无法进入潜水"), !1) : !((t = t * (this.ActorComp?.HalfHeight ?? 0) * 2) < MIN_DIVING_WATER_DEPTH && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 水深不足，无法进入潜水", ["当前水深：", t]), 1))
    }
    ExitDiving()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 退出潜水，切回游泳");
        this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM,
            Context: "[CharacterDivingComponent.ExitDiving]"
        })
    }
    OnTick(t)
    {
        this.IsOwnMode() ? (0 < this.KNM && (this.KNM -= t); this.KNM <= 0 && this.YNM() || this.EeS()) : (this.KNM = 0; this.ActorComp?.IsRoleAndCtrlByMe && this.zNM())
    }
    zNM()
    {
        var t;
        !this.Entity.GetComponent(229)?.HasTag(-1655034171) || (t = this.SwimComponent?.DetectImmersionDepth(WATER_DEPTH_DETECT_RATIO, !1) ?? CharacterSwimComponent_1.DETECT_FAILED) < AUTO_ENTER_DIVING_IMMERSION_RATIO || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 浸没过深，自动进入潜水", ["当前浸没比值：", t]); this.TryEnterDiving(!1))
    }
    YNM()
    {
        var t = this.SwimComponent?.DetectImmersionDepth(EXIT_DIVING_WATER_DEPTH_RATIO, !1) ?? CharacterSwimComponent_1.DETECT_FAILED;
        return !(t < 0 || t >= EXIT_DIVING_WATER_DEPTH_RATIO || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[CharacterDivingComponent] 水深不足，自动退出潜水", ["当前水深比值：", t]); this.ExitDiving(), 0))
    }
    EeS()
    {
        if (this.WNM)
        {
            var e = CharacterDivingComponent_1.IeS;
            e.DeepCopy(this.ActorComp.InputDirectProxy);
            let t = 0;
            0 < this.KNM ? t = -1 : (this.InputComponent.IsJumpPressing && (t += 1); this.InputComponent.IsDropPressing && --t), 0 !== t && this.MoveComponent && (this.MoveComponent.GravityUp.Multiply(t, CharacterDivingComponent_1.TeS), e.AdditionEqual(CharacterDivingComponent_1.TeS));
            this.WNM.SetDirectionInput(e.ToUeVectorOld());
            this.WNM.SetFacingInput(this.ActorComp.InputQuatProxy.ToUeQuat())
        }
    }
    IsOwnMode()
    {
        var t = this.MoveComponent?.CharacterMovement;
        return !!t && 6 === t.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_DIVING
    }
    GetDivingInput()
    {
        return this.WNM?.GetDirectionInput() ?? Vector_1.Vector.ZeroVector
    }
};
CharacterDivingComponent.IeS = Vector_1.Vector.Create(0, 0, 0);
CharacterDivingComponent.TeS = Vector_1.Vector.Create(0, 0, 0);
CharacterDivingComponent = CharacterDivingComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(403)], CharacterDivingComponent);
exports.CharacterDivingComponent = CharacterDivingComponent;
//# sourceMappingURL=CharacterDivingComponent.js.map
