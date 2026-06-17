"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventLockInputState = void 0;
const InputDistributeDefine_1 = require("../Ui/InputDistribute/InputDistributeDefine");
class LevelEventLockInputState
{

    static get RealLockInput()
    {

        return this.CLe
    }
    static Lock(t)
    {

        this.CLe = !0;
        this.InputTagNames = t
    }
    static Unlock()
    {

        this.CLe = !1;
        this.InputLimitEsc = !1;
        this.InputTagNames = []
    }
    static IsLockInput()
    {

        return !this.GmViewOpening && this.CLe
    }
    static get IsInputTagHasUiInputRoot()
    {

        return !!LevelEventLockInputState.InputTagNames && LevelEventLockInputState.InputTagNames.includes(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag)
    }
}(exports.LevelEventLockInputState = LevelEventLockInputState).CLe = !1;
LevelEventLockInputState.GmViewOpening = !1;
LevelEventLockInputState.InputTagNames = [];
LevelEventLockInputState.InputLimitView = [];
LevelEventLockInputState.InputLimitEsc = !1;
//# sourceMappingURL=LevelEventLockInputState.js.map
