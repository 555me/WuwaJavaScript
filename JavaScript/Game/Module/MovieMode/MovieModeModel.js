"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MovieModeModel = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
class MovieModeModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.MovieModeHideUiTimeThreshold = 0;
        this.lGf = new Set
    }
    OnInit()
    {

        return this.rRf(), !0
    }
    rRf()
    {

        this.MovieModeHideUiTimeThreshold = CommonParamById_1.configCommonParamById.GetIntConfig("MovieModeHideUiTimeThreshold") ?? 1;
        this.MovieModeHideUiTimeThreshold *= CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
    FreezeUi(e)
    {

        this.lGf.add(e)
    }
    UnFreezeUi(e)
    {

        this.lGf.delete(e)
    }
    get IsFreezingUi()
    {

        return 0 < this.lGf.size
    }
    OnClear()
    {

        return !0
    }
}
exports.MovieModeModel = MovieModeModel;
//# sourceMappingURL=MovieModeModel.js.map
