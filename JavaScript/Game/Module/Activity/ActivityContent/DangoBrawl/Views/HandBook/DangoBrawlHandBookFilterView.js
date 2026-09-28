"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookFilterView = exports.DangoBrawlHandBookFilterOpenData = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
DangoBrawlHandBookFilterSortItem_1 = require("./DangoBrawlHandBookFilterSortItem");
class DangoBrawlHandBookFilterOpenData
{
    constructor()
    {
        this.SelectedOccupationIds = [];
        this.OnConfirm = void 0
    }
}
exports.DangoBrawlHandBookFilterOpenData = DangoBrawlHandBookFilterOpenData;
class DangoBrawlHandBookFilterView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.XqS = [];
        this.YqS = t =>
        {
            this.XqS.length = 0;
            this.XqS.push(...t)
        };
        this.Zs_ = () =>
        {
            this.zqS?.ResetSelection();
            this.XqS.length = 0
        };
        this.Qho = () =>
        {
            this.yUc?.OnConfirm?.(this.XqS);
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Zs_], [1;
this.Qho]]
    }
    async OnBeforeStartAsync()
    {
        this.zqS = new DangoBrawlHandBookFilterSortItem_1.DangoBrawlHandBookFilterSortItem;
        this.zqS.OnClickSortList = this.YqS, await this.zqS.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnBeforeShow()
    {
        this.yUc = this.OpenParam;
        this.XqS.length = 0;
        this.XqS.push(...this.yUc?.SelectedOccupationIds ?? []);
        this.zqS?.SetSelectedIds(this.XqS)
    }
}
exports.DangoBrawlHandBookFilterView = DangoBrawlHandBookFilterView;
//# sourceMappingURL=DangoBrawlHandBookFilterView.js.map
