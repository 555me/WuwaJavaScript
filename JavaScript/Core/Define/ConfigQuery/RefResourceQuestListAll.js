"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRefResourceQuestListAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RefResourceQuestList_1 = require("../Config/RefResourceQuestList"),
    DB = "db_refresourcequestlist.db",
    FILE = "UniverseEditor/QuestRefMapBlockConfig/RefResourceQuestList.csv",
    TABLE = "RefResourceQuestList",
    COMMAND = "select BinData from `RefResourceQuestList`",
    KEY_PREFIX = "RefResourceQuestListAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRefResourceQuestListAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRefResourceQuestListAll.GetConfigList");
exports.configRefResourceQuestListAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (e) {
                var t = KEY_PREFIX + ")";
                const n = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (n) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), n
            }
            const n = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([o, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = RefResourceQuestList_1.RefResourceQuestList.getRootAsRefResourceQuestList(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(i.buffer)));
                n.push(i)
            }
            return e && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, n, n.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), n
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RefResourceQuestListAll.js.map
