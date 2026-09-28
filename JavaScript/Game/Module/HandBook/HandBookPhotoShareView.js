"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HandBookPhotoShareView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ModelManager_1 = require("../../Manager/ModelManager");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
class HandBookPhotoShareView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wei = void 0;
        this.Cfy = () =>
        {
            this.pfy()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [5, UE.UIArtText], [1, UE.UIItem], [4, UE.UIItem]]
    }
    OnBeforeShowImplement()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotoSaveViewPersonalInfoShowRefresh; this.Cfy)
    }
    OnAfterHideImplement()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotoSaveViewPersonalInfoShowRefresh; this.Cfy)
    }
    pfy()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.PhotoAndShareShowPlayerName, !0);
        this.GetItem(1).SetUIActive(e);
        this.GetItem(4).SetUIActive(e)
    }
    OnStart()
    {
        var e, t, i;
        this.Wei = this.OpenParam;
        this.Wei && (e = this.Wei.Index; this.GetText(2).SetText(this.Wei.TypeText[e]); this.GetText(3).SetText(this.Wei.NameText[e]); i = this.Wei.HandBookType; t = this.Wei.ConfigId[e]; i = ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(i, t); t = TimeUtil_1.TimeUtil.DateFormat9String(i.CreateTimeStampSecond); this.GetArtText(5)?.SetText(t); i = this.GetTexture(0); this.SetTextureByPath(this.Wei.TextureList[e], i); this.pfy())
    }
}
exports.HandBookPhotoShareView = HandBookPhotoShareView;
//# sourceMappingURL=HandBookPhotoShareView.js.map
