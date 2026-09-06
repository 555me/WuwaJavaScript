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
    SaveDataToProto(t)
    {
        t.dOy = Math.trunc(this.fde(4));
        t.mOy = Math.trunc(this.fde(5));
        t.gOy = Math.trunc(this.fde(7))
    }
    LoadDataFromProto(t)
    {
        this.SetUpValueMap.set(4, t.dOy);
        this.SetUpValueMap.set(5, t.mOy);
        this.SetUpValueMap.set(7, t.gOy)
    }
    fde(t)
    {
        return this.SetUpValueMap.get(t) ?? 0
    }
    CopyFrom(t)
    {
        this.SetUpValueMap.clear();
        for (var [o, r] of t.SetUpValueMap) this.SetUpValueMap.set(o, r)
    }
    Capture()
    {
        this.SetUpValueMap.clear();
        for (var [t, o] of ModelManager_1.ModelManager.PhotographModel.GetAllPhotographOption()) PhotographController_1.PhotographController.IsLocalStorageSetup(t) || this.SetUpValueMap.set(t, o)
    }
    TryGetValue(t)
    {
        return this.SetUpValueMap.get(t)
    }
    Apply()
    {}
}
exports.PhotoOptionPart = PhotoOptionPart;
//# sourceMappingURL=PhotoOptionPart.js.map
