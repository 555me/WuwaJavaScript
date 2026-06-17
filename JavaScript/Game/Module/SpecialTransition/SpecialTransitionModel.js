"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialTransitionModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
class SpecialTransitionModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.oOd = void 0
    }
    GetSpecialTransitionParams()
    {

        return this.oOd
    }
    SetSpecialTransitionParams(e)
    {

        return this.oOd ? (Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransitionParams已存在,被重复设置"), !1) : (this.oOd = e, !0)
    }
    ClearSpecialTransitionParams()
    {

        this.oOd = void 0
    }
    IsLoadingMode()
    {

        return void 0 !== this.oOd?.LoadingType
    }
    OnClear()
    {

        return !(this.oOd = void 0)
    }
}
exports.SpecialTransitionModel = SpecialTransitionModel;
//# sourceMappingURL=SpecialTransitionModel.js.map
