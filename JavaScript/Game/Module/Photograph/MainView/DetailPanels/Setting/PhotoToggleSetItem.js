"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoToggleSetItem = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../Util/LguiUtil");
PhotographSetupBase_1 = require("../../../View/PhotographSetupBase");
class PhotoToggleSetItem extends PhotographSetupBase_1.PhotographSetupBase
{
    constructor()
    {
        super(...arguments);
        this.YbM = void 0;
        this.sui = t =>
        {
            this.SetupConfig && (this.MOM(1 == (t = 1 === t ? 1 : 0)), ControllerHolder_1.ControllerHolder.PhotographController.SetPhotographOption(this.SetupConfig.ValueType, t); this.lDM(t))
        };
        this.sDM = (t, e) =>
        {
            this.IsInCurrentMode && t === this.SetupValueType && (this.Refresh(); this.RefreshSubOption())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIExtendToggle], [2, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.sui]]
    }
    OnStart()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.OnPhotographOptionChanged.add(this.sDM)
    }
    Refresh()
    {
        var t;
        this.SetupConfig && 0 === this.SetupConfig.Type && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0); this.SetupConfig.Name); t = 1 === (ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType) ?? 0); this.GetExtendToggle(1)?.SetToggleStateForce(t ? 1 : 0); this.MOM(t))
    }
    MOM(t)
    {
        var e = 0 < (this.SetupConfig?.SubOptions.size ?? 0);
        this.GetItem(2)?.SetUIActive(t && e)
    }
    SetSubItem(t)
    {
        this.GetItem(3)?.SetUIActive(t)
    }
    RefreshSubOption()
    {
        var t;
        this.SetupConfig && (t = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType) ?? 0; this.lDM(t))
    }
    lDM(t)
    {
        if (this.SetupConfig && this.YbM)
        {
            var e, r;
            i = [];
            s = [];
            for ([e, r] of this.SetupConfig.SubOptions)
            {
                var o = e === t;
                for (const l of r.ArrayInt)
                {
                    var h = l;
                    i.push(h), o && s.push(h)
                }
            }
            var a = this.SetupConfig.SubOptionBanType;
            this.YbM(i, s, a)
        }
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.OnPhotographOptionChanged.delete(this.sDM)
    }
    BindRefreshSubOptions(t)
    {
        this.YbM = t
    }
}
exports.PhotoToggleSetItem = PhotoToggleSetItem;
//# sourceMappingURL=PhotoToggleSetItem.js.map
