"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RefCompModifyActorMaterial = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RefCompControllerBase_1 = require("./RefCompControllerBase"),
    PATH_LENGTH = 3;
class RefCompModifyActorMaterial extends RefCompControllerBase_1.RefCompControllerBase {
    constructor() {
        super(...arguments), this.Type = 2, this.oMn = void 0, this.iMn = void 0
    }
    OnStart() {}
    HandleActorMaterial(e) {
        switch (e.Config.Type) {
            case "ChangeMaterialData":
                this.mMn(e.Config.MaterialData, e.Config.ActorRefs.map(e => e.PathName));
                break;
            case "ChangeMPC":
                this.dMn(e.Config.MpcData)
        }
    }
    mMn(e, s) {
        e && "None" !== e ? s.length ? (this.iMn || (this.iMn = new Map), this.oMn || (this.oMn = new Map), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ItemMaterialControllerActorData_C, o => {
            if (o?.IsValid())
                for (const a of s) {
                    var t = a.split(".");
                    if (t.length < PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "[ReferenceComponent:ChangeMaterial]actor路径错误", ["RefPath", a]);
                    else {
                        t = new UE.FName(t[1] + "." + t[2]), t = this.ActorSubsystem.GetActor(t);
                        if (t?.IsValid()) {
                            if (!this.iMn.get(a)) {
                                this.iMn.set(a, !0);
                                var r = this.oMn.get(a);
                                if (r && r.length) {
                                    for (const n of r) ModelManager_1.ModelManager.RenderModuleModel.DisableActorData(n);
                                    r.length = 0, this.oMn.set(a, r)
                                }
                            }
                            r = ModelManager_1.ModelManager.RenderModuleModel.EnableActorData(o, t);
                            let e = this.oMn.get(a);
                            (e = e || new Array).push(r), this.oMn.set(a, e)
                        }
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "此LevelEvent只能配置在SceneActorRefComponent中")
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[ReferenceComponent]目标actor未配置") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[ReferenceComponent]未配置对应MaterialData")
    }
    dMn(e) {
        e && "None" !== e ? ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ItemMaterialControllerMPCData_C, e => {
            e?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "此LevelEvent只能配置在SceneActorRefComponent中"), ModelManager_1.ModelManager.RenderModuleModel.UpdateItemMaterialParameterCollection(e)
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[ReferenceComponent]未配置对应MPCData")
    }
    ResetActorMaterialClearMap() {
        this.iMn?.clear()
    }
}
exports.RefCompModifyActorMaterial = RefCompModifyActorMaterial;
//# sourceMappingURL=RefCompModifyActorMaterial.js.map