"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SoPatchWrapper = void 0;
const UE = require("ue");
class SoPatchWrapper {
    static async LoadPatch(e) {
        return new Promise(r => {
            UE.KuroOnPatchCallback.GetInstance()
                ?.Callback.Clear(), UE.KuroOnPatchCallback.GetInstance()
                ?.Callback.Add((e, s) => {
                    r({
                        IsSuccess: e,
                        Message: s
                    })
                }), UE.KuroTinkerTools.LoadPatch(e)
        })
    }
}
exports.SoPatchWrapper = SoPatchWrapper;
//# sourceMappingURL=SoPatchWrapper.js.map
