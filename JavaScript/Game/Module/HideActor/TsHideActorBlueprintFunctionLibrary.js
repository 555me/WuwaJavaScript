"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
HideActorController_1 = require("./HideActorController");
class TsHideActorBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{

    Constructor()
    {}
    static HideMesh()
    {

        HideActorController_1.HideActorController.HideMesh()
    }
    static HideEffect()
    {

        HideActorController_1.HideActorController.HideEffect()
    }
    static ShowMesh()
    {

        HideActorController_1.HideActorController.ShowMesh()
    }
    static ShowEffect()
    {

        HideActorController_1.HideActorController.ShowEffect()
    }
    static HideNpcMesh()
    {

        HideActorController_1.HideActorController.HideNpcMesh()
    }
    static HideNpcEffect()
    {

        HideActorController_1.HideActorController.HideNpcEffect()
    }
    static ShowNpcMesh()
    {

        HideActorController_1.HideActorController.ShowNpcMesh()
    }
    static ShowNpcEffect()
    {

        HideActorController_1.HideActorController.ShowNpcEffect()
    }
    static SetHideParameter(t, e)
    {

        HideActorController_1.HideActorController.SetHideParameter(t, e)
    }
    static ResetHideParameter()
    {

        HideActorController_1.HideActorController.ResetHideParameter()
    }
}
exports.default = TsHideActorBlueprintFunctionLibrary;
//# sourceMappingURL=TsHideActorBlueprintFunctionLibrary.js.map
