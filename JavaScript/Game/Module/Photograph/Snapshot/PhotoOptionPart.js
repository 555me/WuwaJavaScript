"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoOptionPart = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
PhotographController_1 = require("../PhotographController");
class PhotoOptionPart
{
    constructor()
    {
        this.SetUpValueMap = new Map
    }
    Capture()
    {
        this.SetUpValueMap.clear();
        for (var [o, r] of ModelManager_1.ModelManager.PhotographModel.GetAllPhotographOption()) PhotographController_1.PhotographController.IsLocalStorageSetup(o) || this.SetUpValueMap.set(o, r)
    }
    TryGetValue(o)
    {
        return this.SetUpValueMap.get(o)
    }
    Apply()
    {}
}
exports.PhotoOptionPart = PhotoOptionPart;
//# sourceMappingURL=PhotoOptionPart.js.map
