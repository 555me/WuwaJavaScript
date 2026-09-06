"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemBase = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
DangoBrawlUtil_1 = require("./Util/DangoBrawlUtil");
class DangoBrawlItemBase
{
    constructor(t, e)
    {
        this._A = 0;
        this.Mne = 0;
        this.rbv = 0;
        this.Snv = 0;
        this.qxa = void 0;
        this.IPS = void 0;
        this._A = t;
        this.Mne = e;
        this.qxa = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(this.Mne);
        this.rbv = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(e);
        this.IPS = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateType(this.rbv);
        this.Snv = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateBoundSize(this.rbv)
    }
    get MyUid()
    {
        return this._A
    }
    get MyConfigId()
    {
        return this.Mne
    }
    get MyTemplateId()
    {
        return this.rbv
    }
    get MyBoundSize()
    {
        return this.Snv
    }
    get MyType()
    {
        return this.qxa
    }
    get MyTemplateType()
    {
        return this.IPS
    }
}
exports.DangoBrawlItemBase = DangoBrawlItemBase;
//# sourceMappingURL=DangoBrawlItemBase.js.map
