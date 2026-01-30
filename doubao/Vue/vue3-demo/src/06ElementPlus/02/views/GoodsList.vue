<template>
  <div class="goods-page">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-input
        v-model="searchKey"
        placeholder="请输入商品名称搜索"
        style="width: 300px"
        clearable
        @keyup.enter="fetchGoodsList"
        />
      <el-button type="primary" @click="fetchGoodsList" icon="el-icon-search">
        搜索
      </el-button>
    </div>

    <!-- 商品列表表格 -->
    <el-table
      :data="goodsList"
      border
      stripe
      highlight-current-row
      style="width: 100%; margin-top: 20px"
      >
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column prop="name" label="商品名称" min-width="200" />
      <el-table-column prop="price" label="价格(元)" width="100" align="center" />
      <el-table-column prop="stock" label="库存" width="100" align="center" />
      <el-table-column label="操作" width="180" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" icon="el-icon-edit">
            编辑
          </el-button>
          <el-button
            type="danger"
            size="small"
            icon="el-icon-delete"
            @click="handleDelete(scope.row.id)"
            >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <el-pagination
      style="margin-top: 20px; text-align: right"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="pagination.pageNum"
      :page-sizes="[10, 20, 50]"
      :page-size="pagination.pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      >
    </el-pagination>

    <!-- 删除确认弹窗（Modal） -->
    <el-dialog
      v-model="deleteDialogVisible"
      title="确认删除"
      width="400px"
      @close="resetDeleteState"
      >
      <p>确定要删除ID为 {{ deleteGoodsId }} 的商品吗？此操作不可恢复！</p>
      <template #footer>
        <el-button @click="deleteDialogVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmDelete">确定删除</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
  import { ref, reactive, onMounted } from 'vue'
  // AutoImport自动导入ElMessage/ElMessageBox，无需手动import

  // 1. 搜索关键词
  const searchKey = ref('')
  // 2. 商品列表数据
  const goodsList = ref([])
  // 3. 分页参数
  const pagination = reactive({
    pageNum: 1,
    pageSize: 10
  })
  // 4. 总条数
  const total = ref(0)
  // 5. 删除弹窗相关
  const deleteDialogVisible = ref(false)
  const deleteGoodsId = ref('')

  // 6. 页面挂载后加载商品列表
  onMounted(() => {
    fetchGoodsList()
  })

  // 7. 模拟获取商品列表数据
  const fetchGoodsList = () => {
    // 模拟接口请求
    setTimeout(() => {
      // 模拟原始数据
      let mockData = [
        { id: 1, name: '小米14 Pro', price: 4999, stock: 100 },
        { id: 2, name: '华为Mate70', price: 5999, stock: 80 },
        { id: 3, name: 'iPhone 16', price: 7999, stock: 50 },
        { id: 4, name: 'vivo X200', price: 4299, stock: 120 },
        { id: 5, name: 'OPPO Find X8', price: 4599, stock: 90 },
        { id: 6, name: '荣耀Magic7', price: 3999, stock: 70 },
          { id: 7, name: '红米K80', price: 2499, stock: 200 },
      { id: 8, name: '一加13', price: 3899, stock: 60 },
      { id: 9, name: '真我GT7', price: 2999, stock: 150 },
      { id: 10, name: 'iQOO 13', price: 3299, stock: 110 },
      { id: 11, name: '三星S25 Ultra', price: 8999, stock: 30 },
      { id: 12, name: '魅族21 Pro', price: 4399, stock: 40 }
    ]

    // 搜索过滤
    if (searchKey.value) {
      mockData = mockData.filter(item => item.name.includes(searchKey.value))
    }

    // 分页处理
    total.value = mockData.length
    const start = (pagination.pageNum - 1) * pagination.pageSize
    const end = start + pagination.pageSize
    goodsList.value = mockData.slice(start, end)
  }, 500)
}

// 8. 分页事件：每页条数变化
const handleSizeChange = (val) => {
  pagination.pageSize = val
  fetchGoodsList()
}

// 9. 分页事件：页码变化
const handleCurrentChange = (val) => {
  pagination.pageNum = val
  fetchGoodsList()
}

// 10. 点击删除按钮，打开确认弹窗
const handleDelete = (id) => {
  deleteGoodsId.value = id
  deleteDialogVisible.value = true
}

// 11. 重置删除状态
const resetDeleteState = () => {
  deleteGoodsId.value = ''
}

// 12. 确认删除
const confirmDelete = () => {
  // 模拟删除接口请求
  setTimeout(() => {
    ElMessage.success(`删除ID为 ${deleteGoodsId.value} 的商品成功！`)
    deleteDialogVisible.value = false
    fetchGoodsList() // 重新加载列表
  }, 500)
}
</script>

<style scoped>
.goods-page {
  max-width: 1200px;
  margin: 20px auto;
  padding: 0 15px;
}
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>