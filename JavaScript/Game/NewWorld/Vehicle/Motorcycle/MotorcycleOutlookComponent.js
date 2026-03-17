"use strict";
var __decorate = this && this.__decorate || function(t, o, e, r) {
    var i, s = arguments.length,
        n = s < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, o, e, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(i = t[h]) && (n = (s < 3 ? i(n) : 3 < s ? i(o, e, n) : i(o, e)) || n);
    return 3 < s && n && Object.defineProperty(o, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleOutlookComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MotorDecorationsById_1 = require("../../../../Core/Define/ConfigQuery/MotorDecorationsById"),
    MotorStickerById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerById"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    tmpTrans = Transform_1.Transform.Create();
class StickerParams {
    constructor(t, o = 0) {
        this.StickerId = 0, this.PdHandle = 0, this.StickerId = t, this.PdHandle = o
    }
}
class DecorationItem {
    constructor(t, o) {
        this.ParentMesh = t, this.Index = o, this.yen = void 0, this.Y4g = 0, this.yen = t.GetOwner().AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, new UE.Transform, !1, new UE.FName("Dec" + o.toString())), this.yen.SetComponentTickEnabled(!1), this.yen.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1)
    }
    SetDecorationId(o) {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 6, "Equip Decoration", ["Index", this.Index], ["From", this.Y4g], ["To", o]), this.Y4g !== o) {
            if (!this.yen) return !1;
            if (0 === (this.Y4g = o)) this.yen.SetSkeletalMesh(void 0), this.yen.SetComponentTickEnabled(!1);
            else {
                var t = MotorDecorationsById_1.configMotorDecorationsById.GetConfig(o);
                if (!t?.ModelId) return Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 6, "Equip Decoration Error. 缺失Excel配置", ["Id", o]), this.yen.SetSkeletalMesh(void 0), this.yen.SetComponentTickEnabled(!1), !1;
                const e = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, t.ModelId.toString());
                if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 6, "Equip Decoration Error. 缺失DT配置", ["Id", o], ["DecConfigId", t.ModelId]), this.yen.SetSkeletalMesh(void 0), this.yen.SetComponentTickEnabled(!1), !1;
                ResourceSystem_1.ResourceSystem.LoadAsync(e.SkeletalMesh.ToAssetPathName(), UE.SkeletalMesh, t => {
                    this.Y4g === o && (this.yen.SetSkeletalMesh(t), this.yen.SetComponentTickEnabled(!0), e.SetMasterFollow && (this.yen.SetMasterPoseComponent(this.ParentMesh, !0), this.yen.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1)), this.yen.SetMasterPoseComponent(void 0, !1), e.AnimBlueprint && ResourceSystem_1.ResourceSystem.LoadAsync(e.AnimBlueprint.ToAssetPathName(), UE.Class, t => {
                        this.yen.SetAnimClass(t)
                    }), 0 < e.AttachSocket.Num() ? this.yen.K2_AttachToComponent(this.ParentMesh, e.AttachSocket.Get(0), 0, 0, 0, !1) : this.yen.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), 0 < e.AttachTrans.Num() ? tmpTrans.FromUeTransform(e.AttachTrans.Get(0)) : (tmpTrans.SetLocation(Vector_1.Vector.ZeroVectorProxy), tmpTrans.SetRotation(Quat_1.Quat.IdentityProxy), tmpTrans.SetLocation(Vector_1.Vector.OneVectorProxy)), this.yen.D_K2_SetRelativeTransform(tmpTrans.ToUeTransform(), !1, void 0, !1))
                })
            }
        }
        return !0
    }
}
let MotorcycleOutlookComponent = class MotorcycleOutlookComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.SkelMeshComp = void 0, this.CurrentDecoration = new Array, this.CurrentStickers = new Array, this.CharRenderComp = void 0
    }
    OnStart() {
        var t = this.Entity.GetComponent(248);
        return t && (this.SkelMeshComp = t.Actor.Mesh, this.CharRenderComp = t.Actor.CharRenderingComponent, Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 6, "EquipMotor OnStart"), this.EquipMotor(t.CreatureData.MotorOutlookInfo)), !0
    }
    EquipMotor(t) {
        return this.EquipDecoration(t?.Tvg), this.EquipMotorSticker(t?.Gpf)
    }
    EquipDecoration(t) {
        var o = t ?? [];
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 6, "Equip Decorations", ["length", o.length]), this.SkelMeshComp) {
            for (let t = 0; t < o.length; ++t) this.CurrentDecoration.length <= t && this.CurrentDecoration.push(new DecorationItem(this.SkelMeshComp, t)), this.CurrentDecoration[t].SetDecorationId(o[t]);
            for (let t = o.length; t < this.CurrentDecoration.length; ++t) this.CurrentDecoration[t].SetDecorationId(0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 6, "No Mesh to Equip.")
    }
    EquipMotorSticker(t) {
        var o = t ?? [];
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 6, "Equip MotorStickers", ["length", o.length]);
        for (let t = 0; t < o.length; ++t) {
            this.CurrentStickers.length <= t && this.CurrentStickers.push(new StickerParams(0));
            var e, r, i = this.CurrentStickers[t],
                s = o[t];
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 6, "Equip MotorSticker", ["Index", t], ["From", i.StickerId], ["To", s]), i.StickerId !== s && (i.PdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(i.PdHandle), i.PdHandle = 0), i.StickerId = s) && ((e = MotorStickerById_1.configMotorStickerById.GetConfig(s))?.MaterialDA ? (r = ResourceSystem_1.ResourceSystem.Load(e.MaterialDA, UE.PD_CharacterControllerData_C)) ? i.PdHandle = this.CharRenderComp?.AddMaterialControllerData(r) ?? 0 : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 6, "Motor CharCtrl not found.", ["Path", e?.MaterialDA]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 6, "Motor stickerId not found.", ["Id", s]))
        }
        for (let t = o.length; t < this.CurrentStickers.length; ++t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 6, "EquipMotor Clear", ["Index", t]);
            var n = this.CurrentStickers[t];
            n.PdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(n.PdHandle), n.PdHandle = 0), n.StickerId = 0
        }
        return !0
    }
};
MotorcycleOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(271)], MotorcycleOutlookComponent), exports.MotorcycleOutlookComponent = MotorcycleOutlookComponent;
//# sourceMappingURL=MotorcycleOutlookComponent.js.map