"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoDropDownItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
PhotoDropDownById_1 = require("../../../../../Core/Define/ConfigQuery/PhotoDropDownById");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextTitleItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
FightPhotoSetupBase_1 = require("./FightPhotoSetupBase");
class FightPhotoDropDownItem extends FightPhotoSetupBase_1.FightPhotoSetupBase
{
    constructor()
    {
        super(...arguments);
        this.hbi = void 0;
        this.g8e = e =>
        {
            return new LguiUtil_1.TableTextArgNew(e.TextId)
        };
        this.ELt = (e, t) =>
        {
            this.OnSetupValueChange(t.Id);
            this.hIv()
        };
        this.xQe = () =>
        {
            this.SetupConfig && this.hIv()
        };
        this.m8e = e => new OneTextDropDownItem_1.OneTextDropDownItem(e);
        this.c8e = e => new OneTextTitleItem_1.OneTextTitleItem(e)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.hbi = new CommonDropDown_1.CommonDropDown(this.GetItem(0); this.m8e; this.c8e), await this.hbi.Init();
        this.hbi.SetOnSelectCall(this.ELt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.xQe)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.UIViewPortSizeChanged; this.xQe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.xQe)
    }
    Refresh()
    {
        this.SetupConfig && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1); this.SetupConfig.Name); this._bi(); this.hIv())
    }
    lIv()
    {
        return ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoSetupOption(this.SetupConfig.Id) ?? this.SetupConfig.DefaultDropDownIndex
    }
    _bi()
    {
        var e = [];
        for (const i of this.SetupConfig.DropDownList)
        {
            var t = PhotoDropDownById_1.configPhotoDropDownById.GetConfig(i);
            !t || !t.IsShowInLowDevice && Info_1.Info.IsLowMemoryDevice || e.push(t)
        }
        const o = this.lIv();
        this.hbi.InitScroll(e; this.g8e, e.findIndex(e => e.Id === o))
    }
    hIv()
    {
        var e, t, o;
        i = this.GetText(2);
        i && (1 === this.SetupConfig.Id && (e = this.lIv(); e = PhotoDropDownById_1.configPhotoDropDownById.GetConfig(e)) ? (e = Number(e.Param[0]); o = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World); t = Math.round(o.X * e); o = Math.round(o.Y * e); i.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(i, "FightPhoto_CurrentResolutionText", t + "×" + o)) : i.SetUIActive(!1))
    }
}
exports.FightPhotoDropDownItem = FightPhotoDropDownItem;
//# sourceMappingURL=FightPhotoDropDownItem.js.map
