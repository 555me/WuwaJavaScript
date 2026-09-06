"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCharacterPart = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
PhotographController_1 = require("../PhotographController");
class PhotoCharacterPart
{
    constructor()
    {
        this.MontageId = 0
    }
    Capture()
    {
        this.MontageId = ModelManager_1.ModelManager.PhotographModel.MontageId
    }
    Apply()
    {
        var r;
        this.MontageId !== ModelManager_1.ModelManager.PhotographModel.MontageId && (!(this.MontageId <= 0) && (r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid ? PhotographController_1.PhotographController.PlayPhotoMontage(r; this.MontageId) : PhotographController_1.PhotographController.ResetPhotoMontage())
    }
}
exports.PhotoCharacterPart = PhotoCharacterPart;
//# sourceMappingURL=PhotoCharacterPart.js.map
